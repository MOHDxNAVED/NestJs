import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PasswordService {
    private readonly SALT_ROUND=10;

    public async hash(plain_password:string):Promise<string>{
        return bcrypt.hash(plain_password,this.SALT_ROUND);
    }

    public async verify(plain_password:string,hashed_password:string):Promise<boolean>{
        return await bcrypt.compare(plain_password,hashed_password)
    }
}
