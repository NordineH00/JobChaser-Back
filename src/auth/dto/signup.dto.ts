import { IsAlpha, IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator"

export class SignupDto {


@IsEmail()
@IsString()
@IsNotEmpty()
email: string;
  
@IsNotEmpty()
@IsString()
@IsStrongPassword({
    minUppercase: 1,
    minLength: 8,
    minNumbers: 1,
    minSymbols: 1,
  })
password: string;


@IsNotEmpty()
@IsString()
pseudo: string;     




}