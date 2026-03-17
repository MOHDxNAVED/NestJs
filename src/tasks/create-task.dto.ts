import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { TaskStatus } from "./tasks.model";
import { CreateTaskLabelDto } from "./create-task-lable.dto";
import { Type } from "class-transformer";

export class CreateTaskDto{
    
    title:string;

    @IsNotEmpty()
    @IsString()
    description:string;

    @IsNotEmpty()
    @IsEnum(TaskStatus)
    status:TaskStatus

    @IsNotEmpty()
    @IsUUID()
    userId:string

    @IsOptional()
    @ValidateNested({each:true})
    @Type(()=>CreateTaskLabelDto)
    labels?:CreateTaskLabelDto[]
}