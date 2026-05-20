import {
  IsString,
  IsNumber,
  IsArray,
  ValidateNested,
  IsNotEmpty,
  IsOptional,
  Min,
  Max,
  IsUrl,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';

export class MoviePersonDto {
  @IsNumber()
  @IsNotEmpty()
  personId: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  typeId: number;
}

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber() 
  @IsNotEmpty()
  @Min(1)
  duration: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(1800)
  @Max(new Date().getFullYear() + 5)
  releaseYear: number;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty({ message: 'At least one genre is required' })
  genreIds: number[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MoviePersonDto)
  people?: MoviePersonDto[];

  @IsOptional()
  @IsString()
  @IsUrl()
  posterUrl?: string;

  @IsInt()
  @IsOptional() 
  reviewsCount: number;
  
  @IsUrl()
  @IsOptional()
  trailerUrl: string;
}