import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Question {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  quizId: string;

  @Column()
  text: string;

  @Column('simple-array')
  options: string[];

  @Column()
  correctAnswer: string;
}
