import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import { Genre } from 'src/genre/genre.entity';
import { MoviePerson } from '../movie-person/movie-person.entity';
import { Rating } from 'src/rating/rating.entity'; 
@Entity()
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true }) 
  duration: number; 

  @Column()
  releaseYear: number;

  @Column({ nullable: true })
  posterUrl: string;

  @Column({ default: 0 })
  reviewsCount: number;

  @Column({nullable:true})
  trailerUrl: string;

  @ManyToMany(() => Genre, (genre) => genre.movies, { cascade: true })
  @JoinTable()
  genres: Genre[];

  @OneToMany(() => MoviePerson, (moviePerson) => moviePerson.movie, {
    cascade: true, 
    onDelete: 'CASCADE' 
  })
  moviePeople: MoviePerson[];


  @OneToMany(() => Rating, (rating) => rating.movie)
  ratings: Rating[];

  
  averageRating?: number;
}