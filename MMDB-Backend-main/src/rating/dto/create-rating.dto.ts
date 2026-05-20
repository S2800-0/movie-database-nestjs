import { IsInt, IsOptional, IsString, Min, Max } from 'class-validator';

export class CreateRatingDto {
  @IsInt()
  @Min(1)
  @Max(10)
  value: number;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsInt()
  movieId: number;
}
