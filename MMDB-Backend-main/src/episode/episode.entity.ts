import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm'; 
import { Season } from 'src/season/season.entity';
import { EpisodePerson } from 'src/episode-person/episode-person.entity';

@Entity('episodes')
export class Episode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  episodeNumber: number;

  @Column()
  title: string;

  @Column({ type: 'date' })
  releaseDate: Date;

  @Column({ nullable: true })
  duration: number;

  @ManyToOne(() => Season, (season) => season.episodes)
  @JoinColumn({ name: 'seasonId' })
  season: Season;

  @Column()
  seasonId: number;

  @OneToMany(() => EpisodePerson, (episodePerson) => episodePerson.episode, { cascade: true })
  episodePersons: EpisodePerson[]; 
}