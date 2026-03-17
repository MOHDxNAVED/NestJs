import { Exclude, Expose } from "class-transformer";
import { Tasks } from "../tasks/task.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Role } from "./role.enum";

@Entity()
export class User{
    @PrimaryGeneratedColumn('uuid')
    @Expose()
    id:string

    @Column()
    @Expose()
    name:string

    @Column()
    @Expose()
    email:string

    @Column()
    @Exclude()
    password:string

    @CreateDateColumn()
    @Expose()
    createdAt:Date
    
    @UpdateDateColumn()
    @Expose()
    updatedAt:Date

    @OneToMany(()=>Tasks,(task)=>task.user)
    @Expose()
    tasks:Tasks[]

    @Column('text',{array:true,default:[Role.USER]})
    @Expose()
    roles:Role[]

}