import { IsInt, IsString, IsOptional } from 'class-validator';

export class CreateEpisodePersonDto {
  @IsInt()
  personId: number;

  @IsInt()
  episodeId: number;

  @IsInt()
  typeId: number;

  @IsOptional()
  @IsString()
  characterName?: string;
}