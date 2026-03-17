import { IsEnum, IsOptional, IsString } from "class-validator";
import { TaskStatus } from "./tasks.model";
import { Transform } from "class-transformer";

export class findTaskParams{
    @IsOptional()
    @IsEnum(TaskStatus)
    status?:TaskStatus

  

}