// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

import { 
  UAE_TRADESPEOPLE_DATA, 
  getTradesPeopleByCity, 
  getTradesPeopleByTrade,
  getTradesPeopleByCityAndTrade,
  getUAECities,
  getAvailableTrades 
} from '../seed-data';

describe('UAE Tradespeople Seed Data', () => {
  test('should have data for all UAE emirates', () => {
    const cities = getUAECities();
    const expectedCities = [
      'dubai', 'abu dhabi', 'sharjah', 'ajman', 
      'fujairah', 'ras al khaimah', 'umm al quwain'
    ];
    
    expectedCities.forEach(city => {
      expect(cities).toContain(city);
    });
  });

  test('should have all three trade types', () => {
    const trades = getAvailableTrades();
    expect(trades).toContain('plumber');
    expect(trades).toContain('electrician');
    expect(trades).toContain('carpenter');
  });

  test('should have valid phone numbers', () => {
    UAE_TRADESPEOPLE_DATA.forEach(person => {
      expect(person.contactNumber).toMatch(/^\+971-50-\d{3}-\d{4}$/);
    });
  });

  test('should have reasonable hourly rates', () => {
    UAE_TRADESPEOPLE_DATA.forEach(person => {
      expect(person.hourlyRate).toBeGreaterThan(100);
      expect(person.hourlyRate).toBeLessThan(200);
    });
  });

  test('should filter by city correctly', () => {
    const dubaiTradespeople = getTradesPeopleByCity('dubai');
    expect(dubaiTradespeople.length).toBeGreaterThan(0);
    dubaiTradespeople.forEach(person => {
      expect(person.city).toBe('dubai');
    });
  });

  test('should filter by trade correctly', () => {
    const plumbers = getTradesPeopleByTrade('plumber');
    expect(plumbers.length).toBeGreaterThan(0);
    plumbers.forEach(person => {
      expect(person.trade).toBe('plumber');
    });
  });

  test('should filter by city and trade correctly', () => {
    const dubaiPlumbers = getTradesPeopleByCityAndTrade('dubai', 'plumber');
    expect(dubaiPlumbers.length).toBeGreaterThan(0);
    dubaiPlumbers.forEach(person => {
      expect(person.city).toBe('dubai');
      expect(person.trade).toBe('plumber');
    });
  });

  test('should have at least one tradesperson per emirate', () => {
    const cities = getUAECities();
    cities.forEach(city => {
      const cityTradespeople = getTradesPeopleByCity(city);
      expect(cityTradespeople.length).toBeGreaterThan(0);
    });
  });

  test('should have realistic data structure', () => {
    UAE_TRADESPEOPLE_DATA.forEach(person => {
      expect(typeof person.name).toBe('string');
      expect(person.name.length).toBeGreaterThan(0);
      expect(['plumber', 'electrician', 'carpenter']).toContain(person.trade);
      expect(typeof person.city).toBe('string');
      expect(typeof person.hourlyRate).toBe('number');
      expect(typeof person.contactNumber).toBe('string');
    });
  });
});