import { Expose } from "class-transformer";
import { object } from "joi";

export class AdminResponse{
    constructor(private readonly partial?:Partial<AdminResponse>){
        Object.assign(this,partial)
    }

    @Expose()
    message:string;
}