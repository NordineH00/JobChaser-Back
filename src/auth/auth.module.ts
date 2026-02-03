import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from 'prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { TokenService } from './token.service';
import { UsersService } from 'src/users/users.service';

@Module({
  imports: [JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: "15m"},
    }),],
  providers: [AuthService, PrismaService, UsersService, TokenService],
  controllers: [AuthController]
})
export class AuthModule {}
