// Test script to verify file size validation
import { readFileSync } from 'fs';
import { CsvFilePipe } from './src/laptops/pipes/csv-file.pipe';
import { BadRequestException } from '@nestjs/common';

function testFileSizeValidation() {
  const pipe = new CsvFilePipe();
  
  // Test with file over 2MB
  console.log('Testing with file over 2MB...');
  try {
    const largeFile = {
      buffer: readFileSync('over-2mb-file.csv'),
      mimetype: 'text/csv',
      originalname: 'over-2mb-file.csv',
      size: 3282740, // Over 2MB
    } as Express.Multer.File;
    
    const result = pipe.transform(largeFile);
    console.log('Large file passed validation (this should not happen):', !!result);
  } catch (error) {
    if (error instanceof BadRequestException) {
      console.log('Large file correctly rejected:', error.message);
    } else {
      console.error('Unexpected error:', error);
    }
  }
  
  // Test with valid file size
  console.log('\nTesting with valid file size...');
  try {
    const validFile = {
      buffer: readFileSync('sample-laptops.csv'),
      mimetype: 'text/csv',
      originalname: 'sample-laptops.csv',
      size: 586, // Under 2MB
    } as Express.Multer.File;
    
    const result = pipe.transform(validFile);
    console.log('Valid file passed validation:', !!result);
  } catch (error) {
    if (error instanceof BadRequestException) {
      console.log('Valid file incorrectly rejected:', error.message);
    } else {
      console.error('Unexpected error:', error);
    }
  }
}

testFileSizeValidation();