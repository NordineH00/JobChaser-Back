import { Type } from 'class-transformer';
import { IsString, IsOptional, IsBoolean, IsUUID, IsInt } from 'class-validator';

export class CompanyDto {
  @IsString()
  name: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  registrationNumber?: number;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsOptional()
  @IsUUID()
  addressId: string;

  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}

export class CreateCompanyDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsInt()
  registrationNumber?: number;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsUUID()
  userId: string;

  @IsOptional()
  @IsUUID()
  addressId: string;

  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}

