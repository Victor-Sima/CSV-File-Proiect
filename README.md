# Laptop CSV API

This is a NestJS application that provides CSV import/export functionality for laptop data with full validation.

## Features

1. **CSV Import Endpoint** - POST `/laptops/import`
   - Accepts CSV files with laptop data
   - Validates file type, size, and structure
   - Processes each row with DTO validation
   - Returns detailed import results

2. **CSV Export Endpoint** - GET `/laptops/export`
   - Exports laptop data as CSV
   - Supports filtering via query parameters
   - Proper CSV headers for download

3. **Laptop Management Endpoints**
   - GET `/laptops` - Get all laptops (with filtering)
   - GET `/laptops/:id` - Get a specific laptop
   - DELETE `/laptops/:id` - Delete a laptop

## Installation

```bash
npm install
```

## Running the Application

```bash
# Development mode
npm run start

# Watch mode
npm run start:dev

# Production mode
npm run start:prod
```

## API Endpoints

### Import Laptops from CSV

```http
POST /laptops/import
Content-Type: multipart/form-data

file: [CSV file with laptop data]
```

**Response:**
```json
{
  "totalRows": 10,
  "successful": 7,
  "failed": 3,
  "errors": [
    {
      "row": 2,
      "data": {...},
      "errors": ["email must be a valid email", "age must be at least 18"]
    }
  ],
  "imported": [/* successfully imported laptops */]
}
```

### Export Laptops to CSV

```http
GET /laptops/export
GET /laptops/export?minPrice=1000&maxPrice=2000
```

### Get All Laptops

```http
GET /laptops
GET /laptops?minPrice=1000&maxPrice=2000
```

### Get Laptop by ID

```http
GET /laptops/1
```

### Delete Laptop

```http
DELETE /laptops/1
```

## CSV File Validation

The application validates CSV files using the `CsvFilePipe`:

1. Checks if file exists
2. Verifies file extension is .csv
3. Ensures file size is less than 2MB
4. Validates that headers match the `CreateLaptopDto`
5. Checks that all rows have the correct number of columns

## Testing with Postman

A Postman collection is included in the file `Laptop CSV API.postman_collection.json` with pre-configured requests for all endpoints.

## Sample CSV Format

```csv
brand,model,price,processor,ram,storage,screenSize,weight,releaseDate
Dell,XPS 13,1200,i7,16,512,13.3,1.2,2023-01-15
Apple,MacBook Pro,2000,M1,16,1024,16,1.4,2023-02-20
```

## Validation Rules

The following validation rules apply to laptop data:

- `brand`: String, required
- `model`: String, required
- `price`: Number ≥ 0, required
- `processor`: String, required
- `ram`: Number ≥ 1 (GB), required
- `storage`: Number ≥ 1 (GB), required
- `screenSize`: Number ≥ 10 (inches), required
- `weight`: Number ≥ 0.5 (kg), required
- `releaseDate`: Valid date, optional