import { Module } from '@nestjs/common';
import { LaptopsService } from './laptops.service';
import { LaptopsController } from './laptops.controller';
import { CsvFilePipe } from './pipes/csv-file.pipe';

@Module({
  controllers: [LaptopsController],
  providers: [LaptopsService, CsvFilePipe],
  exports: [LaptopsService],
})
export class LaptopsModule {}