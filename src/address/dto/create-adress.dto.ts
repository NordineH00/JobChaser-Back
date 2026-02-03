import { Type } from 'class-transformer';
import { IsString, IsOptional } from 'class-validator';

export class CreateAddressDto {
    @IsString()
    streetName: string;

    @IsOptional()
    @IsString()
    streetNumber?: string;

    @IsString()
    zipCode: string;

    @IsString()
    city: string;

    @IsOptional()
    @IsString()
    country?: string;
}
