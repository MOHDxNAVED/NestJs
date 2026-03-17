import { Transform, Type } from "class-transformer"
import { IsEnum, IsIn, IsInt, IsOptional, IsString, Max, Min, MinLength } from "class-validator"
import { TaskStatus } from "../tasks/tasks.model"

export class PaginationParams{

    @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Min(1)
    @Max(10000)
    limit:number=5


    @IsOptional()
    @Type(()=>Number)
    @IsInt()
    @Min(0)
    offset:number=0

    @IsOptional()
    @IsEnum(TaskStatus)
    status?:TaskStatus

    @IsOptional()
    @MinLength(3)
    @IsString()
    search?:string

    @IsOptional()
    @Transform(({value}:{value?:string})=>{
        if(!value) return undefined;
        return value.split(',').map((label)=>label.trim())
        .filter((label)=>label.length);
    })
    labels:string[]

    @IsOptional()
    @IsIn(['title','status'])
    sortBy?:string='createdAt'

    @IsOptional()
    @IsIn(['ASC','DESC'])
    sortOrder?:'ASC'|'DESC'='DESC';
}