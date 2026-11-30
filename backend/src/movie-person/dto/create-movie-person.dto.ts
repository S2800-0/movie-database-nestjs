import { IsInt, IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateMoviePersonDto {
  @IsInt()
  @IsNotEmpty()
  movieId: number;

  @IsInt()
  @IsNotEmpty()
  personId: number;
  
  @IsInt()
  @IsNotEmpty()
  typeId: number;

  @IsString()
  @IsOptional()
  characterName?: string;
}