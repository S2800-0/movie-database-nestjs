import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Person } from '../person/person.entity';
import { Episode } from '../episode/episode.entity';  
import { Type } from '../type/type.entity';

@Entity()
export class EpisodePerson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  characterName: string;

  @ManyToOne(() => Person, (person) => person.episodePersons, { onDelete: 'CASCADE' })
  person: Person;

  @ManyToOne(() => Episode, (episode) => episode.episodePersons, { onDelete: 'CASCADE' })
  episode: Episode;

  @ManyToOne(() => Type, (type) => type.episodePeople, { onDelete: 'SET NULL' })
  type: Type;
}