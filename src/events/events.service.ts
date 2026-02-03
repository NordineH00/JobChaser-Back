import { Injectable } from '@nestjs/common';

import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) { }

  create(createEventDto: CreateEventDto) {
    return this.prisma.event.create({
      data: createEventDto,
      include: { company: true, application: true, address: true },
    });
  }

  findAllByUser(userId: string) {
    return this.prisma.event.findMany({
      where: { userId },
      include: { company: true, application: true, address: true },
      orderBy: { startTime: 'desc' },
    });
  }

  async findOne(id: string) {
    return await this.prisma.event.findUnique({
      where: { id },
      include: { company: true, application: true, address: true },
    });
  }

  async findAllByAppsId(applicationId: string) {
    return this.prisma.event.findMany({
      where: { applicationId },
      include: {
        company: true,
        application: true,
        address: true,
      },
      orderBy: { startTime: 'asc' },
    });
  }



  update(id: string, updateEventDto: UpdateEventDto) {
    return this.prisma.event.update({
      where: { id },
      data: updateEventDto,
    });
  }

  remove(id: string) {
    return this.prisma.event.delete({
      where: { id },
    });
  }
}
