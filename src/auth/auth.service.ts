import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { SignupDto } from './dto/signup.dto';
import * as argon2 from 'argon2';
import { SigninDto } from './dto/signin.dto';
import { JwtService } from '@nestjs/jwt';
import {
  IJwtOptions,
  IPayload,
  IRequestWithPayloadAndRefresh,
} from 'src/interfaces/auth.interface';
import { Token, TokenType } from '@prisma/client';
import { TokenService } from './token.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private readonly tokenService: TokenService,
    
  ) {}

   

  async verifyPassword(userPassword: string, password: string) {
    return argon2.verify(userPassword, password);
  }

   // Génère des tokens et les sauvegarder
  async generateAndSaveTokens(userId: string) {
    const tokens = await this.tokenService.generateTokens(userId);
    await this.tokenService.saveRefreshToken(userId, tokens.refresh_token);
    return tokens;
  }

  // Valide un refresh token
  async validateRefreshToken(userId: string, refreshToken: string) {
    return this.tokenService.validateRefreshToken(userId, refreshToken);
  }

  // Supprime le refresh token
  async deleteRefreshToken(userId: string) {
    return this.tokenService.deleteRefreshToken(userId);
  }


  
  
}
