import {
  IsString,
  IsNumber,
  IsArray,
  IsNotEmpty,
  IsOptional,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateShowDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string; 

  @IsNumber()
  @IsNotEmpty()
  @Min(1800) 
  @Max(new Date().getFullYear() + 5) 
  releaseYear: number;

  @IsArray()
  @IsNumber({}, { each: true }) 
  @IsNotEmpty({ message: 'At least one genre is required' })
  genreIds: number[]; 
}