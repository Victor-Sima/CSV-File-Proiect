import { Controller, Get, Post, Delete, Param, ParseIntPipe, Query, Res, UploadedFile, UseInterceptors, HttpException, HttpStatus } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { LaptopsService, ImportError } from './laptops.service';
import { QueryLaptopDto } from './dto/query-laptop.dto';
import { CsvFilePipe } from './pipes/csv-file.pipe';

@Controller('laptops')
export class LaptopsController {
  constructor(private readonly laptopsService: LaptopsService) {}

  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  async import(@UploadedFile(CsvFilePipe) file: Express.Multer.File): Promise<{
    totalRows: number;
    successful: number;
    failed: number;
    errors: ImportError[];
    imported: any[];
  }> {
    try {
      const result = await this.laptopsService.importFromCsv(file.buffer);
      return result;
    } catch (error) {
      throw new HttpException(
        'Failed to import CSV file',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get('export')
  async export(@Query() query: QueryLaptopDto, @Res() res: Response) {
    const csvData = this.laptopsService.exportToCsv(query);
    
    res.header('Content-Type', 'text/csv');
    res.header('Content-Disposition', 'attachment; filename="laptops.csv"');
    return res.send(csvData);
  }

  @Get('export-brand-model')
  async exportBrandAndModel(@Query() query: QueryLaptopDto, @Res() res: Response) {
    const csvData = this.laptopsService.exportBrandAndModelToCsv(query);
    
    res.header('Content-Type', 'text/csv');
    res.header('Content-Disposition', 'attachment; filename="laptops-brand-model.csv"');
    return res.send(csvData);
  }

  @Get()
  findAll(@Query() query: QueryLaptopDto) {
    return this.laptopsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const laptop = this.laptopsService.findOne(id);
    if (!laptop) {
      throw new HttpException('Laptop not found', HttpStatus.NOT_FOUND);
    }
    return laptop;
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    const laptop = this.laptopsService.findOne(id);
    if (!laptop) {
      throw new HttpException('Laptop not found', HttpStatus.NOT_FOUND);
    }
    this.laptopsService.remove(id);
    return { message: 'Laptop deleted successfully' };
  }
}