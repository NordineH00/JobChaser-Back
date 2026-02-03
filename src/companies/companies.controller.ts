import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { CompaniesService } from './companies.service';

import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { CompanyDto, CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Controller('companies')
@UseGuards(AccessTokenGuard)
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) { }

  @Post()
  async create(@Body() createCompanyDto: CompanyDto, @Req() req: any) {
    const userId = req.user.id;
    const payload: CreateCompanyDto = { ...createCompanyDto, userId }
    return this.companiesService.create(payload);
  }

  @Get()
  async findAll(@Req() req) {
    if (!req.user?.id) {
      throw new UnauthorizedException('No user on request');
    }
    const res = await this.companiesService.findAll(req.user.id);
    return res;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!id) {
      throw new UnauthorizedException('No userId on request');
    }
    const res = await this.companiesService.findOne(id);
    return res;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCompanyDto: UpdateCompanyDto, @Req() req) {
    return this.companiesService.update(id, updateCompanyDto, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req) {
    return this.companiesService.remove(id, req.user.id);
  }
}
