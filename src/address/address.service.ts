import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateAddressDto } from './dto/create-adress.dto';
import { UpdateAddressDto } from './dto/update-adress.dto';



@Injectable()
export class AddressService {
  constructor(private prisma: PrismaService) { }

  create(createAddressDto: CreateAddressDto) {
    return this.prisma.address.create({
      data: createAddressDto,
    });
  }

  async findOne(id: string) {
    return await this.prisma.address.findUnique({
      where: { id },
    });
  }

  update(id: string, updateAddressDto: UpdateAddressDto) {
    return this.prisma.address.update({
      where: { id },
      data: updateAddressDto,
    });
  }

  remove(id: string) {
    return this.prisma.address.delete({
      where: { id },
    });
  }
}
