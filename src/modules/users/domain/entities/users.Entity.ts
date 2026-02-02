import { PrimaryGeneratedColumn, Entity, Column } from 'typeorm';

@Entity()
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ default: 0 })
  attempts: number;

  @Column({ default: 'user' })
  role: 'user' | 'admin'; // added role for ownership/admin checks
}
