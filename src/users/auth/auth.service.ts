import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../create-user.dto';
import { User } from '../user.entity';
import { PasswordService } from '../password/password.service';

@Injectable()
export class AuthService {
    constructor(private readonly userService:UsersService, private readonly jwtservice:JwtService,
        private readonly passwordService:PasswordService
    ){}

    public async register(creaUserDto:CreateUserDto):Promise<User>{
        const existingUser=await this.userService.findUserByEmail(creaUserDto.email)
        if(existingUser){
            throw new ConflictException('Email Already Exist')
        }

        const user=await this.userService.createUser(creaUserDto);
        return user;
    }

    public async login(email:string,password:string):Promise<string>{
        const user=await this.userService.findUserByEmail(email);
        if(!user || !(await this.passwordService.verify(password,user.password))){
            throw new UnauthorizedException('Invalid! Credential');
        }

        return  this.genrateToken(user);
    }

    private  genrateToken(user:User):string{
        const payload={sub:user.id,name:user.name,roles:user.roles}
        return  this.jwtservice.sign(payload)
    }
}
