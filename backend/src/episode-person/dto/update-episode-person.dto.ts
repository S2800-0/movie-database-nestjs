import { PartialType } from '@nestjs/mapped-types';
import { CreateEpisodePersonDto } from './create-episode-person.dto';

export class UpdateEpisodePersonDto extends PartialType(CreateEpisodePersonDto) {}