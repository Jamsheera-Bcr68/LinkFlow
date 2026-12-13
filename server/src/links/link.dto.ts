
import {
  IsNotEmpty,
  IsString,
  IsUrl,
  IsOptional,
  MaxLength,
  IsDateString,
} from "class-validator";

export class CreateLinkDto {
  @IsNotEmpty()
  @IsString()
  @IsUrl({
    protocols: ["http", "https"],
    require_protocol: true,
  })
  originalUrl: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
