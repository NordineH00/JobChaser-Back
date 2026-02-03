import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { ApplicationDto, CreateApplicationDto } from './dto/create-application.dto';


@Controller('applications')
@UseGuards(AccessTokenGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) { }

  @Post()
  async create(@Body() createApplicationDto: ApplicationDto, @Req() req: any) {
    console.log("userid", req.user.id)
    const userId = req.user.id;
    const payload: CreateApplicationDto = { ...createApplicationDto, userId }
    return await this.applicationsService.create(payload);
  }

  @Get()
  async findAll(@Req() req: any) {
    if (!req.user?.id) {
      throw new UnauthorizedException('No user on request'); // renvoie 401 propre
    }
    const res = await this.applicationsService.findAllByUser(req.user.id);

    return res;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!id) {
      throw new UnauthorizedException('No userId on request');
    }
    const res = await this.applicationsService.findOne(id);
    return res;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateApplicationDto: UpdateApplicationDto) {
    return this.applicationsService.update(id, updateApplicationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.applicationsService.remove(id);
  }
}