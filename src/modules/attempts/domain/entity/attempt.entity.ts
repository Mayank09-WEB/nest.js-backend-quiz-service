import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Attempt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  quizId: string;

  @Column()
  userId: string;

  @Column({ default: 0 })
  score: number;

  @Column({ default: false })
  completed: boolean;
}
