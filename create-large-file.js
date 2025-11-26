const fs = require('fs');

// Create a large CSV file over 2MB
let content = 'brand,model,price,processor,ram,storage,screenSize,weight,releaseDate\n';

// Add many rows to exceed 2MB
for(let i = 0; i < 50000; i++) {
  content += `Brand${i},Model${i},${1000+i},Processor${i},${8+i%24},${256+i%1792},${13+i%4},${1+i%3},${2020+i%5}-01-01\n`;
}

fs.writeFileSync('over-2mb-file.csv', content);
console.log('Created file with size:', fs.statSync('over-2mb-file.csv').size, 'bytes');