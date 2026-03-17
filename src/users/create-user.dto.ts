import { IsEmail, IsNotEmpty, Matches, MinLength, minLength } from "class-validator";

export class CreateUserDto{
    
    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsNotEmpty()
    name:string;

    @IsNotEmpty()
    @MinLength(6)
    @Matches(/[0-9]/, {
    message: 'Password must contain at least 1 number',
  })
  @Matches(/[^A-Za-z0-9]/, {
    message: 'Password must contain at least 1 special character',
  })
  password: string;
}