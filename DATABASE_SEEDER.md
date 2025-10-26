# Database Seeder for UAE Tradespeople

This custom resource automatically seeds the DynamoDB `TradesPersonsTable` with sample tradespeople data for all UAE cities when the stack is deployed.

## Overview

The database seeder creates realistic sample data for:
- **30+ tradespeople** across all 7 UAE emirates
- **3 trade types**: plumbers, electricians, and carpenters
- **Realistic pricing** based on emirate location
- **UAE phone numbers** in the correct format
- **Arabic names** appropriate for the region

## Cities Covered

- **Dubai** - Premium rates (AED 140-180/hour)
- **Abu Dhabi** - Government capital rates (AED 145-185/hour)
- **Sharjah** - Cultural capital rates (AED 130-165/hour)
- **Ajman** - Competitive rates (AED 125-160/hour)
- **Fujairah** - East coast rates (AED 120-155/hour)
- **Ras Al Khaimah** - Northern emirate rates (AED 115-150/hour)
- **Umm Al Quwain** - Budget-friendly rates (AED 110-145/hour)

## Architecture

### Components

1. **DatabaseSeeder** (`lib/database-seeder.ts`)
   - CDK construct that creates the seeding infrastructure
   - Uses AWS Lambda and Custom Resources
   - Handles both creation and cleanup

2. **Seed Data** (`lib/seed-data.ts`)
   - Structured data definitions
   - Helper functions for filtering data
   - Type-safe interfaces

3. **Lambda Function** (inline Python code)
   - Handles the actual DynamoDB operations
   - Generates unique IDs for each tradesperson
   - Provides proper error handling and logging

### How It Works

1. **On Stack Creation**: 
   - Lambda function is invoked via Custom Resource
   - Iterates through the seed data
   - Creates DynamoDB items with unique IDs
   - Logs successful insertions

2. **On Stack Deletion**:
   - Scans the table for all items
   - Deletes all seeded records
   - Ensures clean teardown

3. **On Stack Update**:
   - No action required (data persists)

## Usage

The seeder is automatically included when you deploy the BookingAgentStack:

```typescript
// Already integrated in lib/booking-agent-stack.ts
new DatabaseSeeder(this, 'DatabaseSeeder', {
  tradesPersonsTable,
});
```

## Data Structure

Each tradesperson record includes:

```typescript
interface TradesPersonData {
  name: string;                    // Arabic name
  trade: 'plumber' | 'electrician' | 'carpenter';
  city: string;                    // UAE city (lowercase)
  hourlyRate: number;              // AED per hour
  contactNumber: string;           // UAE format (+971-50-xxx-xxxx)
}
```

## Helper Functions

The seed data module provides utility functions:

```typescript
import { 
  getTradesPeopleByCity,
  getTradesPeopleByTrade,
  getTradesPeopleByCityAndTrade,
  getUAECities,
  getAvailableTrades 
} from './lib/seed-data';

// Get all plumbers in Dubai
const dubaiPlumbers = getTradesPeopleByCityAndTrade('dubai', 'plumber');

// Get all available cities
const cities = getUAECities();
```

## Customization

To modify the seed data:

1. **Add new tradespeople**: Edit `UAE_TRADESPEOPLE_DATA` in `lib/seed-data.ts`
2. **Add new trades**: Update the trade type union and add data
3. **Add new cities**: Include new city data in the array
4. **Modify rates**: Adjust hourly rates based on market conditions

## Deployment

The seeder runs automatically during:

```bash
# Deploy the stack (triggers seeding)
cdk deploy

# Destroy the stack (triggers cleanup)
cdk destroy
```

## Monitoring

Check CloudWatch logs for the seeder Lambda function:
- Function name: `{StackName}-DatabaseSeeder-SeederFunction-{UniqueId}`
- Log group: `/aws/lambda/{FunctionName}`

## Security

- Lambda function has minimal DynamoDB permissions (read/write to TradesPersonsTable only)
- Custom resource uses least-privilege IAM policies
- CDK Nag suppressions included for known safe patterns

## Troubleshooting

### Common Issues

1. **Seeding fails**: Check Lambda logs for DynamoDB errors
2. **Duplicate data**: Ensure clean stack deletion before redeployment
3. **Permission errors**: Verify IAM roles have DynamoDB access

### Manual Cleanup

If automatic cleanup fails:

```bash
# Scan and delete items manually via AWS CLI
aws dynamodb scan --table-name {TradesPersonsTableName}
aws dynamodb delete-item --table-name {TableName} --key '{"tradesPersonId":{"S":"tp_12345678"}}'
```

## Cost Considerations

- Lambda execution: ~5 seconds per deployment
- DynamoDB writes: 30+ items per deployment
- Custom Resource: No additional charges
- Total cost: < $0.01 per deployment