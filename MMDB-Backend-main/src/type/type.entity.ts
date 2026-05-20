import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MoviePerson } from '../movie-person/movie-person.entity';
import { EpisodePerson } from '../episode-person/episode-person.entity'; 

@Entity()
export class Type {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; 

  @OneToMany(() => MoviePerson, (mp) => mp.type)
  moviePeople: MoviePerson[];

  @OneToMany(() => EpisodePerson, (ep) => ep.type)
  episodePeople: EpisodePerson[];
}