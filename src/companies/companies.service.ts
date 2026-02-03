import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { Company } from '@prisma/client';


@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) { }

  async create(body: CreateCompanyDto): Promise<Company> {
    return this.prisma.company.create({
      data: body,
    });
  }

  async findAll(userId: string) {
    return await this.prisma.company.findMany({
      where: { userId },
      include: { address: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return await this.prisma.company.findFirst({
      where: { id },
      include: { address: true, applications: true },
    });
  }

  update(id: string, body: UpdateCompanyDto, userId: string) {
    return this.prisma.company.updateMany({
      where: { id, userId },
      data: body,
    });
  }

  remove(id: string, userId: string) {
    return this.prisma.company.deleteMany({
      where: { id, userId },
    });
  }
}
