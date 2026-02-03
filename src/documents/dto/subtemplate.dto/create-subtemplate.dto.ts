import { IsString, IsOptional, IsArray } from 'class-validator';

export class CreateSubTemplateDto {
  @IsString()
  name: string;

  @IsString()
  content: string; // squelette HTML avec placeholders

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  variables?: string[]; // noms des variables utilisées

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  createdBy: string;
}
