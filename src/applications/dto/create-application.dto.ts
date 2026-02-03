import { IsString, IsOptional, IsEnum, IsUUID, IsBoolean } from 'class-validator';
import { ApplicationStatus } from '@prisma/client';

export class ApplicationDto {
  @IsString()
  jobTitle: string;

  @IsOptional()
  @IsString()
  jobReference?: string;

  @IsEnum(ApplicationStatus)
  appStatus: ApplicationStatus;

  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  contact?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  observation?: string;

  @IsOptional()
  @IsUUID()
  companyId: string;

  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}

export class CreateApplicationDto {
  @IsString()
  jobTitle: string;

  @IsOptional()
  @IsString()
  jobReference?: string;

  @IsEnum(ApplicationStatus)
  appStatus: ApplicationStatus;

  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  contact?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  observation?: string;

  @IsOptional()
  @IsUUID()
  companyId: string;

  @IsUUID()
  userId: string;

  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}
