import { Injectable } from '@nestjs/common';

import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { PrismaService } from 'prisma/prisma.service';
import { ApplicationStatus } from '@prisma/client';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) { }

  async create(createApplicationDto: CreateApplicationDto) {
    return await this.prisma.application.create({
      data: createApplicationDto,
      include: { company: { include: { address: true } } },
    });
  }

  async findAllByUser(userId: string) {
    return await this.prisma.application.findMany({
      where: { userId },
      include: { company: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return await this.prisma.application.findUnique({
      where: { id },
      include: { company: true},
    });
  }

  update(id: string, updateApplicationDto: UpdateApplicationDto) {
    return this.prisma.application.update({
      where: { id },
      data: updateApplicationDto,
    });
  }

  remove(id: string) {
    return this.prisma.application.delete({
      where: { id },
    });
  }
}
