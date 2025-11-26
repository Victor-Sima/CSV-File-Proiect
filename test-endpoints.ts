// Test script to verify all API endpoints
import axios from 'axios';
import FormData from 'form-data';
import { createReadStream } from 'fs';

async function testEndpoints() {
  const baseURL = 'http://localhost:3000';
  
  try {
    // Test 1: Get all laptops (should be empty initially)
    console.log('Test 1: Get all laptops');
    const getAllResponse = await axios.get(`${baseURL}/laptops`);
    console.log('Response:', getAllResponse.data);
    
    // Test 2: Import laptops from CSV
    console.log('\nTest 2: Import laptops from CSV');
    const formData = new FormData();
    formData.append('file', createReadStream('sample-laptops.csv'));
    
    const importResponse = await axios.post(`${baseURL}/laptops/import`, formData, {
      headers: {
        ...formData.getHeaders()
      }
    });
    console.log('Import response:', importResponse.data);
    
    // Test 3: Get all laptops (should have data now)
    console.log('\nTest 3: Get all laptops after import');
    const getAllAfterImportResponse = await axios.get(`${baseURL}/laptops`);
    console.log('Total laptops:', getAllAfterImportResponse.data.length);
    
    // Test 4: Get specific laptop
    console.log('\nTest 4: Get specific laptop');
    const getOneResponse = await axios.get(`${baseURL}/laptops/1`);
    console.log('Laptop 1:', getOneResponse.data);
    
    // Test 5: Export laptops to CSV
    console.log('\nTest 5: Export laptops to CSV');
    const exportResponse = await axios.get(`${baseURL}/laptops/export`, {
      responseType: 'text'
    });
    console.log('Export successful, CSV length:', exportResponse.data.length);
    
    // Test 6: Export filtered laptops to CSV
    console.log('\nTest 6: Export filtered laptops to CSV');
    const exportFilteredResponse = await axios.get(`${baseURL}/laptops/export?minPrice=1000&maxPrice=2000`, {
      responseType: 'text'
    });
    console.log('Filtered export successful, CSV length:', exportFilteredResponse.data.length);
    
    console.log('\nAll tests completed successfully!');
  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
  }
}

testEndpoints();