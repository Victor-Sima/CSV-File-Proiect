import { IsString, IsNumber, IsDate, Min, IsOptional } from 'class-validator';

export class CreateLaptopDto {
  @IsString()
  brand: string;

  @IsString()
  model: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  processor: string;

  @IsNumber()
  @Min(1)
  ram: number; // in GB

  @IsNumber()
  @Min(1)
  storage: number; // in GB

  @IsNumber()
  @Min(10)
  screenSize: number; // in inches

  @IsNumber()
  @Min(0.5)
  weight: number; // in kg

  @IsDate()
  @IsOptional()
  releaseDate?: Date;
}