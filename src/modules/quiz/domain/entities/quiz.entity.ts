import { PrimaryGeneratedColumn,Column,Entity } from "typeorm";
@Entity()
export class Quiz{
   @PrimaryGeneratedColumn('uuid')
    id:string; 
    @Column()
    title:string;
   @Column()
    category:string;
    @Column()
    createdBy:string;
}