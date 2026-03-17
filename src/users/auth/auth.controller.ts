import { Body, ClassSerializerInterceptor, Controller, Get, HttpCode, HttpStatus, NotFoundException, Post, Request, SerializeOptions, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../create-user.dto';
import { User } from '../user.entity';
import { LoginDto } from '../login.dto';
import { LoginResponse } from '../loginResponse';
import { AuthRequest } from '../auth.request';
import { UsersService } from '../users/users.service';
import { Public } from '../decorators/public.decorator';
import { AdminResponse } from '../adminResponse';
import { Role } from '../role.enum';
import { Roles } from '../decorators/roles.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService,
        private readonly userService:UsersService
    ){}

    @Post('register')
    @Public()
    @UseInterceptors(ClassSerializerInterceptor)
    @SerializeOptions({strategy:'excludeAll'})
    @HttpCode(HttpStatus.CREATED)
    async regiter(@Body() createUserDto:CreateUserDto):Promise<User>{
        const user=await this.authService.register(createUserDto);
        return user
    }

    @Post('login')
    @Public()
    async login(@Body() loginDto:LoginDto):Promise<LoginResponse>{
       const accessToken=await this.authService.login(loginDto.email,loginDto.password)
       return new LoginResponse({accessToken})
    }

    @Get('/profile')
    @UseInterceptors(ClassSerializerInterceptor)
    async profile(@Request() req:AuthRequest):Promise<User>{
        const user=await this.userService.findUserById(req.user.sub)
        if(user){
            return user
        }
        throw new NotFoundException();
    }

    @Get('admin')
    @Roles(Role.ADMIN)
    async AdminOnly():Promise<AdminResponse>{
        return new AdminResponse({message:'This is for admins only!'})
    }
}
