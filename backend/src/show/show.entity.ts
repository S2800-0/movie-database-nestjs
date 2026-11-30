import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import { Genre } from 'src/genre/genre.entity'; 
import { Season } from 'src/season/season.entity'; 

@Entity('shows') 
export class Show {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true }) 
  description: string;

  @Column()
  releaseYear: number;

  @ManyToMany(() => Genre, { cascade: true }) 
  @JoinTable({
    name: 'show_genres', 
    joinColumn: { name: 'showId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'genreId', referencedColumnName: 'id' },
  })
  genres: Genre[];

  @OneToMany(() => Season, (season) => season.show, { cascade: true }) 
  seasons: Season[];
}