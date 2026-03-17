import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import { Tasks } from "./task.entity";

@Entity()
@Unique(['name','taskId'])
export class TaskLabels{
    @PrimaryGeneratedColumn('uuid')
    id:string

    @Column()
    name:string;

    @Column()
    @Index()
    taskId:string;

    @ManyToOne(()=>Tasks,(task)=>task.labels,{
        onDelete:'CASCADE',
        orphanedRowAction:'delete'
    })
    task:Tasks

    @CreateDateColumn()
    createdAt:Date

    @UpdateDateColumn()
    updatedAt:Date
    
}