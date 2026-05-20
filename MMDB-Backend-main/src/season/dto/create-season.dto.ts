import { IsNumber, IsNotEmpty, Min, IsOptional } from 'class-validator';

export class CreateSeasonDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(1) 
  seasonNumber: number;

  @IsNumber()
  @IsOptional()
  @Min(1800) 
  releaseYear?: number;

  @IsNumber()
  @IsNotEmpty()
  showId: number; 
}