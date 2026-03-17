import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { TaskStatus } from "./tasks.model";
import { text } from "stream/consumers";
import { User } from "../users/user.entity";
import { TaskLabels } from "./task-label.entity";

@Entity()
export class Tasks{
    @PrimaryGeneratedColumn('uuid')
    id:string
    
    @Column({
        type:"varchar",
        nullable:false,
        length:100
    })
    title:string

    @Column({
        type:"text",
        nullable:false,
    })
    description:string

    @Column({
        type:"enum",
        enum:TaskStatus,
        default:TaskStatus.OPEN,
    })
    status:TaskStatus

    @Column()
    userId:string
    @ManyToOne(()=>User,(user)=>user.tasks,{nullable:false})
    user:User 

     @OneToMany(()=>TaskLabels,(labels)=>labels.task,{
        cascade:true,
        
     })
    labels:TaskLabels[]


    @CreateDateColumn()
    createdAt:Date;

    @UpdateDateColumn()
    updatedAt:Date;

}