import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateLaptopDto } from './dto/create-laptop.dto';
import { QueryLaptopDto } from './dto/query-laptop.dto';
import { Laptop } from './entities/laptop.entity';
import * as Papa from 'papaparse';
import { validate } from 'class-validator';
import { ValidationError } from 'class-validator';

export interface ImportError {
  row: number;
  data: any;
  errors: string[];
}

@Injectable()
export class LaptopsService {
  private laptops: Laptop[] = [];
  private nextId = 1;

  create(createLaptopDto: CreateLaptopDto): Laptop {
    const laptop = new Laptop();
    Object.assign(laptop, createLaptopDto);
    laptop.id = this.nextId++;
    laptop.releaseDate = createLaptopDto.releaseDate || new Date();
    
    this.laptops.push(laptop);
    return laptop;
  }

  async importFromCsv(fileBuffer: Buffer): Promise<{
    totalRows: number;
    successful: number;
    failed: number;
    errors: ImportError[];
    imported: Laptop[];
  }> {
    const csvString = fileBuffer.toString('utf8');
    const parsed = Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true,
    });

    const result = {
      totalRows: parsed.data.length,
      successful: 0,
      failed: 0,
      errors: [] as ImportError[],
      imported: [] as Laptop[],
    };

    for (let i = 0; i < parsed.data.length; i++) {
      const rowData = parsed.data[i];
      const createDto = new CreateLaptopDto();
      
      // Map CSV data to DTO
      Object.keys(rowData).forEach(key => {
        if (key in createDto) {
          // Convert numeric fields
          if (['price', 'ram', 'storage', 'screenSize', 'weight'].includes(key)) {
            createDto[key] = parseFloat(rowData[key]);
          } else if (key === 'releaseDate') {
            createDto[key] = new Date(rowData[key]);
          } else {
            createDto[key] = rowData[key];
          }
        }
      });

      // Validate DTO
      const errors: ValidationError[] = await validate(createDto);
      
      if (errors.length === 0) {
        const laptop = this.create(createDto);
        result.imported.push(laptop);
        result.successful++;
      } else {
        result.failed++;
        result.errors.push({
          row: i + 2, // +1 for header row, +1 for 0-indexed
          data: rowData,
          errors: errors.map(e => Object.values(e.constraints || {})).flat(),
        });
      }
    }

    return result;
  }

  exportToCsv(query?: QueryLaptopDto): string {
    const filteredLaptops = this.findAll(query);
    
    if (filteredLaptops.length === 0) {
      return 'id,brand,model,price,processor,ram,storage,screenSize,weight,releaseDate\n';
    }

    // Create CSV header
    const headers = Object.keys(filteredLaptops[0]).join(',');
    
    // Create CSV rows
    const rows = filteredLaptops.map(laptop => {
      return Object.values(laptop).map(value => {
        if (value instanceof Date) {
          return value.toISOString();
        }
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(',');
    }).join('\n');
    
    return `${headers}\n${rows}`;
  }

  // New method to export only brand and model
  exportBrandAndModelToCsv(query?: QueryLaptopDto): string {
    const filteredLaptops = this.findAll(query);
    
    if (filteredLaptops.length === 0) {
      return 'brand,model\n';
    }

    // Create CSV with only brand and model
    let csvContent = 'brand,model\n';
    
    // Create CSV rows with only brand and model
    const rows = filteredLaptops.map(laptop => {
      return `"${String(laptop.brand).replace(/"/g, '""')}",` +
             `"${String(laptop.model).replace(/"/g, '""')}"`;
    }).join('\n');
    
    return `brand,model\n${rows}`;
  }

  findAll(query?: QueryLaptopDto): Laptop[] {
    if (!query) {
      return [...this.laptops];
    }

    return this.laptops.filter(laptop => {
      if (query.brand && !laptop.brand.toLowerCase().includes(query.brand.toLowerCase())) {
        return false;
      }
      
      if (query.model && !laptop.model.toLowerCase().includes(query.model.toLowerCase())) {
        return false;
      }
      
      if (query.minPrice !== undefined && laptop.price < query.minPrice) {
        return false;
      }
      
      if (query.maxPrice !== undefined && laptop.price > query.maxPrice) {
        return false;
      }
      
      if (query.processor && !laptop.processor.toLowerCase().includes(query.processor.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }

  findOne(id: number): Laptop | undefined {
    return this.laptops.find(laptop => laptop.id === id);
  }

  remove(id: number): void {
    const index = this.laptops.findIndex(laptop => laptop.id === id);
    if (index !== -1) {
      this.laptops.splice(index, 1);
    }
  }
}