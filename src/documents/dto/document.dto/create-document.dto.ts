import { IsString, IsBoolean, IsOptional, IsEnum, IsObject } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  title: string;

  @IsString()
  type: string;

  @IsString()
  templateId: string;

  @IsOptional()
  @IsString()
  userId: string;

  @IsObject()
  content: Record<string, any>;

  @IsOptional()
  @IsString()
  rendered?: string;

  @IsOptional()
  @IsEnum(['pdf', 'docx', 'html'])
  mimeType?: 'pdf' | 'docx' | 'html';

  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}
