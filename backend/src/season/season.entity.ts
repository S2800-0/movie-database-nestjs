import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Show } from 'src/show/show.entity';
import { Episode } from 'src/episode/episode.entity'; 

@Entity('seasons')
export class Season {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  seasonNumber: number;

  @Column({ nullable: true })
  releaseYear: number;

  @ManyToOne(() => Show, (show) => show.seasons)
  @JoinColumn({ name: 'showId' }) 
  show: Show;

  @Column() 
  showId: number;

  @OneToMany(() => Episode, (episode) => episode.season)
  episodes: Episode[];
}