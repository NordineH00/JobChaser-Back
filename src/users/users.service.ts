import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import * as argon2 from 'argon2';


@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findUserByEmailOrPseudo(email: string, pseudo: string) {
  return this.prisma.user.findFirst({
    where: {
      OR: [
        { email },
        { pseudo },
      ],
    },
  });
}
async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }


  async findAll() {
    return this.prisma.user.findMany();
  }

  async createUser(email: string, pseudo: string, password: string) {
      const hashedPassword = await argon2.hash(password);
      return this.prisma.user.create({
        data: { email, pseudo, password: hashedPassword },
      });
    }
}