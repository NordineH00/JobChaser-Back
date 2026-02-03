import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsStrongPassword,
} from "class-validator";

export class SigninDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;
  //   @IsNumberString()
  @IsString()
  //   @IsNotEmpty()
  @IsStrongPassword({
    minUppercase: 1,
    minLength: 8,
    minNumbers: 1,
    minSymbols: 1
  })
  password: string;
}
