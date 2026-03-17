import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';
import { PasswordService } from '../password/password.service';
import { CreateUserDto } from '../create-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private readonly userRepo:Repository<User>,
                private readonly passwordService:PasswordService
    ){}


    //0- create user
    public async createUser(createUserDto:CreateUserDto):Promise<User>{
        const hashedPassword=await this.passwordService.hash(createUserDto.password)
        const user= this.userRepo.create({...createUserDto,password:hashedPassword});
        return await this.userRepo.save(user)
        
    }

   //1- find the user by email
   public async findUserByEmail(email:string):Promise<User|null>{
    return await this.userRepo.findOneBy({email})
   }


   //2- user findBy Id
   public async findUserById(id:string):Promise<User|null>{
    return await this.userRepo.findOneBy({id})
   }

   //3- user delete by id
   public async deleteUser(id:string):Promise<User|null>{
    const user=this.findUserById(id);
    if(!user){
        return null
    }
    this.userRepo.delete(id)
    return user
   }
}
