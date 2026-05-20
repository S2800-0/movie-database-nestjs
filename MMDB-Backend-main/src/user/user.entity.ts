import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Rating } from 'src/rating/rating.entity';
import { UserRole } from 'src/auth/enum/user-role.enum';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @OneToMany(() => Rating, (rating) => rating.user)
  ratings: Rating[];

  @Column({
    type: 'varchar',       
    enum: UserRole,     
    default: UserRole.USER, 
  })
  role: UserRole; 
}

