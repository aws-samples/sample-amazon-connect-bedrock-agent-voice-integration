// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

export interface TradesPersonData {
  name: string;
  trade: 'plumber' | 'electrician' | 'carpenter';
  city: string;
  hourlyRate: number;
  contactNumber: string;
}

export const UAE_TRADESPEOPLE_DATA: TradesPersonData[] = [
  // London - Premium rates due to high demand
  { name: "James Smith", trade: "plumber", city: "london", hourlyRate: 150, contactNumber: "+44-20-7123-4567" },
  { name: "Oliver Johnson", trade: "electrician", city: "london", hourlyRate: 180, contactNumber: "+44-20-7234-5678" },
  { name: "George Williams", trade: "carpenter", city: "london", hourlyRate: 160, contactNumber: "+44-20-7345-6789" },
  { name: "Harry Brown", trade: "plumber", city: "london", hourlyRate: 140, contactNumber: "+44-20-7456-7890" },
  { name: "Jack Jones", trade: "electrician", city: "london", hourlyRate: 170, contactNumber: "+44-20-7567-8901" },
  { name: "Charlie Davis", trade: "carpenter", city: "london", hourlyRate: 155, contactNumber: "+44-20-7678-9012" },

  // Paris - Competitive rates
  { name: "Pierre Dubois", trade: "plumber", city: "paris", hourlyRate: 155, contactNumber: "+33-1-4123-4567" },
  { name: "Jean Martin", trade: "electrician", city: "paris", hourlyRate: 175, contactNumber: "+33-1-4234-5678" },
  { name: "Luc Bernard", trade: "carpenter", city: "paris", hourlyRate: 165, contactNumber: "+33-1-4345-6789" },
  { name: "Marc Petit", trade: "plumber", city: "paris", hourlyRate: 145, contactNumber: "+33-1-4456-7890" },
  { name: "Antoine Durand", trade: "electrician", city: "paris", hourlyRate: 185, contactNumber: "+33-1-4567-8901" },
  { name: "Louis Leroy", trade: "carpenter", city: "paris", hourlyRate: 160, contactNumber: "+33-1-4678-9012" },

  // Berlin - Moderate rates
  { name: "Hans Mueller", trade: "plumber", city: "berlin", hourlyRate: 135, contactNumber: "+49-30-2123-4567" },
  { name: "Klaus Schmidt", trade: "electrician", city: "berlin", hourlyRate: 165, contactNumber: "+49-30-2234-5678" },
  { name: "Wolfgang Fischer", trade: "carpenter", city: "berlin", hourlyRate: 150, contactNumber: "+49-30-2345-6789" },
  { name: "Jurgen Weber", trade: "plumber", city: "berlin", hourlyRate: 130, contactNumber: "+49-30-2456-7890" },
  { name: "Dieter Meyer", trade: "electrician", city: "berlin", hourlyRate: 160, contactNumber: "+49-30-2567-8901" },

  // Madrid - Competitive pricing
  { name: "Carlos Garcia", trade: "electrician", city: "madrid", hourlyRate: 160, contactNumber: "+34-91-123-4567" },
  { name: "Miguel Rodriguez", trade: "carpenter", city: "madrid", hourlyRate: 145, contactNumber: "+34-91-234-5678" },
  { name: "Antonio Martinez", trade: "plumber", city: "madrid", hourlyRate: 125, contactNumber: "+34-91-345-6789" },
  { name: "Jose Lopez", trade: "electrician", city: "madrid", hourlyRate: 155, contactNumber: "+34-91-456-7890" },

  // Rome - Specialized services
  { name: "Marco Rossi", trade: "electrician", city: "rome", hourlyRate: 155, contactNumber: "+39-06-6123-4567" },
  { name: "Giuseppe Russo", trade: "carpenter", city: "rome", hourlyRate: 140, contactNumber: "+39-06-6234-5678" },
  { name: "Francesco Ferrari", trade: "plumber", city: "rome", hourlyRate: 120, contactNumber: "+39-06-6345-6789" },
  { name: "Alessandro Esposito", trade: "electrician", city: "rome", hourlyRate: 150, contactNumber: "+39-06-6456-7890" },

  // Amsterdam - Affordable rates
  { name: "Jan de Vries", trade: "electrician", city: "amsterdam", hourlyRate: 150, contactNumber: "+31-20-123-4567" },
  { name: "Pieter van den Berg", trade: "carpenter", city: "amsterdam", hourlyRate: 135, contactNumber: "+31-20-234-5678" },
  { name: "Klaas Jansen", trade: "plumber", city: "amsterdam", hourlyRate: 115, contactNumber: "+31-20-345-6789" },
  { name: "Hendrik Bakker", trade: "carpenter", city: "amsterdam", hourlyRate: 130, contactNumber: "+31-20-456-7890" },

  // Brussels - Budget-friendly
  { name: "Philippe Dubois", trade: "electrician", city: "brussels", hourlyRate: 145, contactNumber: "+32-2-123-4567" },
  { name: "Luc Lambert", trade: "carpenter", city: "brussels", hourlyRate: 130, contactNumber: "+32-2-234-5678" },
  { name: "Marc Peeters", trade: "plumber", city: "brussels", hourlyRate: 110, contactNumber: "+32-2-345-6789" },
  { name: "Jean Janssens", trade: "plumber", city: "brussels", hourlyRate: 115, contactNumber: "+32-2-456-7890" },
];

// Helper function to get tradespeople by city
export function getTradesPeopleByCity(city: string): TradesPersonData[] {
  return UAE_TRADESPEOPLE_DATA.filter(person => 
    person.city.toLowerCase() === city.toLowerCase()
  );
}

// Helper function to get tradespeople by trade
export function getTradesPeopleByTrade(trade: string): TradesPersonData[] {
  return UAE_TRADESPEOPLE_DATA.filter(person => 
    person.trade.toLowerCase() === trade.toLowerCase()
  );
}

// Helper function to get tradespeople by city and trade
export function getTradesPeopleByCityAndTrade(city: string, trade: string): TradesPersonData[] {
  return UAE_TRADESPEOPLE_DATA.filter(person => 
    person.city.toLowerCase() === city.toLowerCase() && 
    person.trade.toLowerCase() === trade.toLowerCase()
  );
}

// Get all cities covered
export function getUAECities(): string[] {
  return [...new Set(UAE_TRADESPEOPLE_DATA.map(person => person.city))];
}

// Get all trades available
export function getAvailableTrades(): string[] {
  return [...new Set(UAE_TRADESPEOPLE_DATA.map(person => person.trade))];
}