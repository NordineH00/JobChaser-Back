import { IsString, IsOptional, IsEnum, IsDateString, IsBoolean, IsUUID, IsInt, Min } from 'class-validator';
import { EventType, EventStatus } from '@prisma/client';

export class CreateEventDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsEnum(EventType)
  eventType?: EventType;

  @IsDateString()
  startTime: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  duration?: number;

  @IsOptional()
  @IsEnum(EventStatus)
  eventStatus?: EventStatus;

  @IsOptional()
  @IsString()
  remark?: string;

  @IsUUID()
  addressId: string;

  @IsOptional()
  @IsUUID()
  companyId?: string;

  @IsOptional()
  @IsUUID()
  applicationId?: string;

  @IsOptional()
  @IsBoolean()
  isRemote?: boolean;

  @IsOptional()
  @IsString()
  meetingURL?: string;

  @IsOptional()
  @IsString()
  meetingSoftware?: string;

  @IsUUID()
  userId: string;
}
