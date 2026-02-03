import { PartialType } from '@nestjs/swagger';
import { ApplicationDto } from './create-application.dto';




export class UpdateApplicationDto extends PartialType(ApplicationDto) {}