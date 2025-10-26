// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { AwsCustomResource, AwsCustomResourcePolicy, PhysicalResourceId } from 'aws-cdk-lib/custom-resources';
import { Construct } from 'constructs';
import { NagSuppressions } from 'cdk-nag';
import { UAE_TRADESPEOPLE_DATA } from './seed-data';

interface DatabaseSeederProps {
  tradesPersonsTable: dynamodb.Table;
}

export class DatabaseSeeder extends Construct {
  constructor(scope: Construct, id: string, props: DatabaseSeederProps) {
    super(scope, id);

    const { tradesPersonsTable } = props;

    // Create Lambda function for seeding data
    const seederFunction = new lambda.Function(this, 'SeederFunction', {
      runtime: lambda.Runtime.PYTHON_3_13,
      code: lambda.Code.fromInline(`
import json
import boto3
import uuid
from datetime import datetime

def handler(event, context):
    print(f"Event: {json.dumps(event)}")
    
    request_type = event['RequestType']
    table_name = event['ResourceProperties']['TableName']
    tradespeople_data = event['ResourceProperties']['TradesPeopleData']
    
    dynamodb = boto3.resource('dynamodb')
    table = dynamodb.Table(table_name)
    
    if request_type == 'Create':
        try:
            # Seed the database with tradespeople data
            for person in tradespeople_data:
                # Generate a unique ID for each tradesperson
                tradesperson_id = f"tp_{str(uuid.uuid4())[:8]}"
                
                item = {
                    'tradesPersonId': tradesperson_id,
                    'name': person['name'],
                    'trade': person['trade'],
                    'city': person['city'],
                    'hourlyRate': person['hourlyRate'],
                    'contactNumber': person['contactNumber'],
                    'createdAt': datetime.now().isoformat()
                }
                
                table.put_item(Item=item)
                print(f"Added tradesperson: {person['name']} - {person['trade']} in {person['city']}")
            
            return {
                'Status': 'SUCCESS',
                'PhysicalResourceId': 'database-seeder',
                'Data': {
                    'Message': f'Successfully seeded {len(tradespeople_data)} tradespeople records'
                }
            }
            
        except Exception as e:
            print(f"Error seeding database: {str(e)}")
            return {
                'Status': 'FAILED',
                'PhysicalResourceId': 'database-seeder',
                'Reason': str(e)
            }
    
    elif request_type == 'Delete':
        try:
            # Clean up seeded data on stack deletion
            response = table.scan()
            items = response.get('Items', [])
            
            for item in items:
                table.delete_item(Key={'tradesPersonId': item['tradesPersonId']})
                print(f"Deleted tradesperson: {item.get('name', 'Unknown')}")
            
            return {
                'Status': 'SUCCESS',
                'PhysicalResourceId': 'database-seeder',
                'Data': {
                    'Message': f'Successfully cleaned up {len(items)} records'
                }
            }
            
        except Exception as e:
            print(f"Error cleaning up database: {str(e)}")
            # Don't fail deletion even if cleanup fails
            return {
                'Status': 'SUCCESS',
                'PhysicalResourceId': 'database-seeder',
                'Data': {
                    'Message': f'Cleanup completed with warnings: {str(e)}'
                }
            }
    
    else:  # Update
        return {
            'Status': 'SUCCESS',
            'PhysicalResourceId': 'database-seeder',
            'Data': {
                'Message': 'Update operation - no action required'
            }
        }
`),
      handler: 'index.handler',
      timeout: cdk.Duration.minutes(5),
      memorySize: 256,
    });

    // Grant the Lambda function permissions to read/write to the DynamoDB table
    tradesPersonsTable.grantReadWriteData(seederFunction);

    // Create the custom resource
    const customResource = new AwsCustomResource(this, 'DatabaseSeederResource', {
      onCreate: {
        service: 'Lambda',
        action: 'invoke',
        parameters: {
          FunctionName: seederFunction.functionName,
          Payload: JSON.stringify({
            RequestType: 'Create',
            ResourceProperties: {
              TableName: tradesPersonsTable.tableName,
              TradesPeopleData: UAE_TRADESPEOPLE_DATA,
            },
          }),
        },
        physicalResourceId: PhysicalResourceId.of('database-seeder'),
      },
      onDelete: {
        service: 'Lambda',
        action: 'invoke',
        parameters: {
          FunctionName: seederFunction.functionName,
          Payload: JSON.stringify({
            RequestType: 'Delete',
            ResourceProperties: {
              TableName: tradesPersonsTable.tableName,
              TradesPeopleData: UAE_TRADESPEOPLE_DATA,
            },
          }),
        },
      },
      policy: AwsCustomResourcePolicy.fromStatements([
        new cdk.aws_iam.PolicyStatement({
          effect: cdk.aws_iam.Effect.ALLOW,
          actions: ['lambda:InvokeFunction'],
          resources: [seederFunction.functionArn],
        }),
      ]),
    });

    // Ensure the custom resource depends on the table
    customResource.node.addDependency(tradesPersonsTable);

    // Add CDK Nag suppressions
    NagSuppressions.addResourceSuppressions(
      seederFunction,
      [
        {
          id: 'AwsSolutions-IAM5',
          reason: 'Lambda function needs DynamoDB permissions for seeding data',
        },
      ],
      true
    );

    NagSuppressions.addResourceSuppressions(
      this,
      [
        {
          id: 'AwsSolutions-L1',
          reason: 'Custom resource Lambda uses latest runtime for seeding operation',
        },
      ],
      true
    );
  }
}