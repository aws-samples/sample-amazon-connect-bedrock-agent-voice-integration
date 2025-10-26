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
  // Dubai - Premium rates due to high demand
  { name: "Ahmed Al-Rashid", trade: "plumber", city: "dubai", hourlyRate: 150, contactNumber: "+971-50-123-4567" },
  { name: "Mohammed Hassan", trade: "electrician", city: "dubai", hourlyRate: 180, contactNumber: "+971-50-234-5678" },
  { name: "Omar Al-Zaabi", trade: "carpenter", city: "dubai", hourlyRate: 160, contactNumber: "+971-50-345-6789" },
  { name: "Khalid Al-Mansoori", trade: "plumber", city: "dubai", hourlyRate: 140, contactNumber: "+971-50-456-7890" },
  { name: "Saeed Al-Maktoum", trade: "electrician", city: "dubai", hourlyRate: 170, contactNumber: "+971-50-567-8901" },
  { name: "Zayed Al-Falasi", trade: "carpenter", city: "dubai", hourlyRate: 155, contactNumber: "+971-50-678-9012" },

  // Abu Dhabi - Government capital, competitive rates
  { name: "Rashid Al-Nahyan", trade: "plumber", city: "abu dhabi", hourlyRate: 155, contactNumber: "+971-50-789-0123" },
  { name: "Hamdan Al-Qubaisi", trade: "electrician", city: "abu dhabi", hourlyRate: 175, contactNumber: "+971-50-890-1234" },
  { name: "Sultan Al-Dhaheri", trade: "carpenter", city: "abu dhabi", hourlyRate: 165, contactNumber: "+971-50-901-2345" },
  { name: "Majid Al-Suwaidi", trade: "plumber", city: "abu dhabi", hourlyRate: 145, contactNumber: "+971-50-012-3456" },
  { name: "Nasser Al-Blooshi", trade: "electrician", city: "abu dhabi", hourlyRate: 185, contactNumber: "+971-50-123-4568" },
  { name: "Khalifa Al-Mazrouei", trade: "carpenter", city: "abu dhabi", hourlyRate: 160, contactNumber: "+971-50-234-5679" },

  // Sharjah - Cultural capital, moderate rates
  { name: "Abdulla Al-Qasimi", trade: "plumber", city: "sharjah", hourlyRate: 135, contactNumber: "+971-50-345-6780" },
  { name: "Faisal Al-Midfa", trade: "electrician", city: "sharjah", hourlyRate: 165, contactNumber: "+971-50-456-7891" },
  { name: "Tariq Al-Shamsi", trade: "carpenter", city: "sharjah", hourlyRate: 150, contactNumber: "+971-50-567-8902" },
  { name: "Yousef Al-Nuaimi", trade: "plumber", city: "sharjah", hourlyRate: 130, contactNumber: "+971-50-678-9013" },
  { name: "Salem Al-Ketbi", trade: "electrician", city: "sharjah", hourlyRate: 160, contactNumber: "+971-50-789-0124" },

  // Ajman - Smaller emirate, competitive pricing
  { name: "Hassan Al-Nuaimi", trade: "electrician", city: "ajman", hourlyRate: 160, contactNumber: "+971-50-890-1235" },
  { name: "Ali Al-Rashid", trade: "carpenter", city: "ajman", hourlyRate: 145, contactNumber: "+971-50-901-2346" },
  { name: "Ibrahim Al-Zaabi", trade: "plumber", city: "ajman", hourlyRate: 125, contactNumber: "+971-50-012-3457" },
  { name: "Marwan Al-Shamsi", trade: "electrician", city: "ajman", hourlyRate: 155, contactNumber: "+971-50-123-4569" },

  // Fujairah - East coast, specialized services
  { name: "Saif Al-Sharqi", trade: "electrician", city: "fujairah", hourlyRate: 155, contactNumber: "+971-50-234-5680" },
  { name: "Hamad Al-Dhaheri", trade: "carpenter", city: "fujairah", hourlyRate: 140, contactNumber: "+971-50-345-6781" },
  { name: "Obaid Al-Ketbi", trade: "plumber", city: "fujairah", hourlyRate: 120, contactNumber: "+971-50-456-7892" },
  { name: "Rashid Al-Tunaiji", trade: "electrician", city: "fujairah", hourlyRate: 150, contactNumber: "+971-50-567-8903" },

  // Ras Al Khaimah - Northern emirate, affordable rates
  { name: "Saqr Al-Qasimi", trade: "electrician", city: "ras al khaimah", hourlyRate: 150, contactNumber: "+971-50-678-9014" },
  { name: "Khalifa Al-Tunaiji", trade: "carpenter", city: "ras al khaimah", hourlyRate: 135, contactNumber: "+971-50-789-0125" },
  { name: "Mansour Al-Shamsi", trade: "plumber", city: "ras al khaimah", hourlyRate: 115, contactNumber: "+971-50-890-1236" },
  { name: "Ahmed Al-Zaabi", trade: "carpenter", city: "ras al khaimah", hourlyRate: 130, contactNumber: "+971-50-901-2347" },

  // Umm Al Quwain - Smallest emirate, budget-friendly
  { name: "Ahmad Al-Mualla", trade: "electrician", city: "umm al quwain", hourlyRate: 145, contactNumber: "+971-50-012-3458" },
  { name: "Mohammed Al-Ali", trade: "carpenter", city: "umm al quwain", hourlyRate: 130, contactNumber: "+971-50-123-4570" },
  { name: "Rashid Al-Shamsi", trade: "plumber", city: "umm al quwain", hourlyRate: 110, contactNumber: "+971-50-234-5681" },
  { name: "Saeed Al-Dhaheri", trade: "plumber", city: "umm al quwain", hourlyRate: 115, contactNumber: "+971-50-345-6782" },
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

// Get all UAE cities covered
export function getUAECities(): string[] {
  return [...new Set(UAE_TRADESPEOPLE_DATA.map(person => person.city))];
}

// Get all trades available
export function getAvailableTrades(): string[] {
  return [...new Set(UAE_TRADESPEOPLE_DATA.map(person => person.trade))];
}