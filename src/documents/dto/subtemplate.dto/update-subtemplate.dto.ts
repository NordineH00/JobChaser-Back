
import { PartialType } from '@nestjs/swagger';
import { CreateSubTemplateDto } from './create-subtemplate.dto';

export class UpdateSubTemplateDto extends PartialType(CreateSubTemplateDto) {}
