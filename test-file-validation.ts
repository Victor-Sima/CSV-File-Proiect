// Test script to verify file validation
import { readFileSync } from 'fs';
import { CsvFilePipe } from './src/laptops/pipes/csv-file.pipe';

function testFileValidation() {
  const pipe = new CsvFilePipe();
  
  // Test with valid CSV file
  console.log('Testing with valid CSV file...');
  try {
    const validFile = {
      buffer: readFileSync('sample-laptops.csv'),
      mimetype: 'text/csv',
      originalname: 'sample-laptops.csv',
      size: 586,
    } as Express.Multer.File;
    
    const result = pipe.transform(validFile);
    console.log('Valid file passed validation:', !!result);
  } catch (error) {
    console.error('Valid file failed validation:', error.message);
  }
  
  // Test with invalid file type
  console.log('\nTesting with invalid file type...');
  try {
    const invalidFile = {
      buffer: readFileSync('sample-laptops.csv'),
      mimetype: 'text/plain',
      originalname: 'sample-laptops.txt',
      size: 586,
    } as Express.Multer.File;
    
    const result = pipe.transform(invalidFile);
    console.log('Invalid file type passed validation:', !!result);
  } catch (error) {
    console.error('Invalid file type correctly rejected:', error.message);
  }
  
  // Test with file that's too large
  console.log('\nTesting with file that is too large...');
  try {
    const largeFile = {
      buffer: readFileSync('sample-laptops.csv'),
      mimetype: 'text/csv',
      originalname: 'sample-laptops.csv',
      size: 3 * 1024 * 1024, // 3MB
    } as Express.Multer.File;
    
    const result = pipe.transform(largeFile);
    console.log('Large file passed validation:', !!result);
  } catch (error) {
    console.error('Large file correctly rejected:', error.message);
  }
}

testFileValidation();