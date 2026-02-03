import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';


@Controller('events')
@UseGuards(AccessTokenGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) { }

  @Post()
  create(@Body() createEventDto: CreateEventDto, @Req() req: any) {
    createEventDto.userId = req.user.id; // Associe l'utilisateur connecté
    return this.eventsService.create(createEventDto);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.eventsService.findAllByUser(req.user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!id) {
      throw new UnauthorizedException('No userId on request');
    }
    const res = await this.eventsService.findOne(id);
    return res;
  }

  @Get('/application/:id')
  async findAllByAppsId(@Param('id') id: string) {
    if (!id) {
      throw new UnauthorizedException('No userId on request');
    }
    const res = await this.eventsService.findAllByAppsId(id);
   
    return res;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEventDto: UpdateEventDto) {
    return this.eventsService.update(id, updateEventDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eventsService.remove(id);
  }
}
