import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EpisodePerson } from './episode-person.entity';
import { CreateEpisodePersonDto } from './dto/create-episode-person.dto';
import { UpdateEpisodePersonDto } from './dto/update-episode-person.dto';

@Injectable()
export class EpisodePersonService {
  constructor(
    @InjectRepository(EpisodePerson)
    private readonly episodePersonRepository: Repository<EpisodePerson>,
  ) {}

  async create(createEpisodePersonDto: CreateEpisodePersonDto): Promise<EpisodePerson> {
    const episodePerson = this.episodePersonRepository.create(createEpisodePersonDto);
    return this.episodePersonRepository.save(episodePerson);
  }

  findAll(): Promise<EpisodePerson[]> {
    return this.episodePersonRepository.find({ relations: ['person', 'episode', 'type'] });
  }

  async findOne(id: number): Promise<EpisodePerson> {
    const episodePerson = await this.episodePersonRepository.findOne({
      where: { id },
      relations: ['person', 'episode', 'type'],
    });
    if (!episodePerson) {
      throw new NotFoundException(`EpisodePerson with ID ${id} not found`);
    }
    return episodePerson;
  }

  async update(id: number, updateEpisodePersonDto: UpdateEpisodePersonDto): Promise<EpisodePerson> {
    const episodePerson = await this.episodePersonRepository.preload({
      id: id,
      ...updateEpisodePersonDto,
    });
    if (!episodePerson) {
      throw new NotFoundException(`EpisodePerson with ID ${id} not found`);
    }
    return this.episodePersonRepository.save(episodePerson);
  }

  async remove(id: number): Promise<void> {
    const episodePerson = await this.findOne(id);
    await this.episodePersonRepository.remove(episodePerson);
  }
}