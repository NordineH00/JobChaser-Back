import { PartialType } from '@nestjs/swagger';
import { CompanyDto } from './create-company.dto';



export class UpdateCompanyDto extends PartialType(CompanyDto) {}