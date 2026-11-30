import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column } from 'typeorm';
import { Movie } from '../movie/movie.entity';
import { Person } from '../person/person.entity';
import { Type } from 'src/type/type.entity';

@Entity()
export class MoviePerson {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column({ nullable: true })
  characterName: string; 

  @ManyToOne(() => Type, (type) => type.moviePeople)
  @JoinColumn({ name: 'typeId' })
  type: Type;

  @ManyToOne(() => Movie, (movie) => movie.moviePeople, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'movieId' })
  movie: Movie;

  @ManyToOne(() => Person, (person) => person.moviePeople, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'personId' })
  person: Person;
}