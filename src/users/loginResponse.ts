import { Expose } from "class-transformer";
import { object } from "joi";

export class LoginResponse{
    constructor(private readonly partial?:Partial<LoginResponse>){
        Object.assign(this,partial)
    }

    @Expose()
    accessToken:string;
}