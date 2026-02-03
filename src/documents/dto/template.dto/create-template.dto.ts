import { IsString, IsOptional, IsObject, IsEnum } from 'class-validator';

export class CreateTemplateDto {
  @IsString()
  name: string;

  @IsString()
  type: string;

  @IsString()
  content: string;

  @IsOptional()
  @IsObject()
  variables?: Record<
    string,
    {
      key?: string;
      label?: string;
      type: 'string' | 'number' | 'array' | 'subtemplate';
      required?: boolean;
      defaultValue?: any;
      refId?: string;
    }
  >;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  previewUrl?: string;

  @IsString()
  createdBy: string;
}
