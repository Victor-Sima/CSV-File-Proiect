import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { CreateLaptopDto } from '../dto/create-laptop.dto';

@Injectable()
export class CsvFilePipe implements PipeTransform {
  transform(file: Express.Multer.File) {
    // 1. Check if file exists
    if (!file) {
      throw new BadRequestException('File is required');
    }

    // 2. Check extension is .csv
    if (file.mimetype !== 'text/csv' && !file.originalname.endsWith('.csv')) {
      throw new BadRequestException('File must be a CSV');
    }

    // 3. Check size < 2MB
    const maxSize = 2 * 1024 * 1024; // 2MB in bytes
    if (file.size > maxSize) {
      throw new BadRequestException('File size must be less than 2MB');
    }

    // 4. Check headers match CreateLaptopDto
    const fileContent = file.buffer.toString('utf8');
    const lines = fileContent.split('\n').filter(line => line.trim() !== '');
    
    if (lines.length < 1) {
      throw new BadRequestException('CSV file is empty');
    }

    const headers = lines[0].split(',').map(header => header.trim());
    const expectedHeaders = Object.keys(new CreateLaptopDto());
    
    // Check if all expected headers are present
    for (const expectedHeader of expectedHeaders) {
      if (!headers.includes(expectedHeader)) {
        throw new BadRequestException(`Missing required header: ${expectedHeader}`);
      }
    }

    // Check if CSV has the correct number of columns
    const columnCount = headers.length;
    for (let i = 1; i < lines.length; i++) {
      const columns = lines[i].split(',');
      if (columns.length !== columnCount) {
        throw new BadRequestException(`Row ${i + 1} has incorrect number of columns`);
      }
    }

    return file;
  }
}