import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Equals,
} from "class-validator";

export class RegisterDto {
  @IsString({ message: "Full name must be a string." })
  @IsNotEmpty({ message: "Full name is required." })
  fullName: string;

  @IsEmail({}, { message: "Please provide a valid email address." })
  email: string;

  @Equals(true, { message: "You must accept the terms and conditions." })
  acceptTerms: boolean;

  @IsString({ message: "Password must be a string." })
  @MinLength(8, { message: "Password must be at least 8 characters long." })
  password: string;
}

export class LoginDto {
  @IsEmail({}, { message: "Please provide a valid email address." })
  email: string;

  @IsString({ message: "Password must be a string." })
  @IsNotEmpty({ message: "Password is required." })
  password: string;
}
