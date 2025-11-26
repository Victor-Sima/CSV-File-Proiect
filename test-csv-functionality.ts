// Test script to verify CSV functionality
import { readFileSync } from 'fs';
import { LaptopsService } from './src/laptops/laptops.service';
import { CreateLaptopDto } from './src/laptops/dto/create-laptop.dto';

async function testCsvFunctionality() {
  const laptopsService = new LaptopsService();
  
  // Test with valid CSV file
  console.log('Testing CSV import with valid data...');
  try {
    const csvBuffer = readFileSync('sample-laptops.csv');
    const result = await laptopsService.importFromCsv(csvBuffer);
    console.log('Import result:', result);
  } catch (error) {
    console.error('Error during CSV import:', error);
  }
  
  // Test with invalid CSV file
  console.log('\nTesting CSV import with invalid data...');
  try {
    const invalidCsvBuffer = readFileSync('sample-laptops-invalid.csv');
    const result = await laptopsService.importFromCsv(invalidCsvBuffer);
    console.log('Invalid import result:', result);
  } catch (error) {
    console.error('Error during invalid CSV import:', error);
  }
  
  console.log('\nTesting CSV export...');
  const csvData = laptopsService.exportToCsv();
  console.log('Exported CSV data:');
  console.log(csvData);
  
  console.log('\nTesting filtered CSV export...');
  const filteredCsvData = laptopsService.exportToCsv({ minPrice: 1000, maxPrice: 2000 });
  console.log('Filtered CSV data:');
  console.log(filteredCsvData);
}

testCsvFunctionality();