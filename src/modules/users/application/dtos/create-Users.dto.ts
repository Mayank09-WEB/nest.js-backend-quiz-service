import { IsString,IsEmail,MinLength,IsNotEmpty } from "class-validator"; 
export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    name:string;
    @IsEmail()
    @IsNotEmpty()
    email:string;
    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    password:string;
}