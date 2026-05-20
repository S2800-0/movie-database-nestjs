import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MoviePerson } from '../movie-person/movie-person.entity';
import { EpisodePerson } from '../episode-person/episode-person.entity'; 

@Entity()
export class Person {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  photoUrl: string;

  @Column({ type: 'text', nullable: true }) 
  biography: string;

  @Column({ nullable: true }) 
  gender: string;

  @Column({ type: 'date', nullable: true }) 
  birthdate: Date;

  @Column({ nullable: true }) 
  placeOfBirth: string;

  @OneToMany(() => MoviePerson, (moviePerson) => moviePerson.person)
  moviePeople: MoviePerson[];

  @OneToMany(() => EpisodePerson, (episodePerson) => episodePerson.person)
  episodePersons: EpisodePerson[];
}