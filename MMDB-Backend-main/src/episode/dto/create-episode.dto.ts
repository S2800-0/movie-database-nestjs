import { IsNumber, IsNotEmpty, IsString, Min, IsDateString, IsOptional } from 'class-validator';

export class CreateEpisodeDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  episodeNumber: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsDateString() 
  @IsNotEmpty()
  releaseDate: string; 

  @IsNumber()
  @IsOptional()
  @Min(1)
  duration?: number; 

  @IsNumber()
  @IsNotEmpty()
  seasonId: number; 
}