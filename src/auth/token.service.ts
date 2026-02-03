import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'prisma/prisma.service';
import * as argon2 from 'argon2';
import { TokenType } from '@prisma/client';


@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

   

  async generateTokens(userId: string) {

    const access_token = await this.jwtService.signAsync({ id: userId });

   const refresh_token = await this.jwtService.signAsync(
      { id: userId },
      { secret: process.env.REFRESH_SECRET_KEY, expiresIn: '1d' },
    );

    return { access_token, refresh_token };
  }

  async saveRefreshToken(userId: string, refreshToken: string) {
  const hashed = await argon2.hash(refreshToken);

  await this.prisma.$transaction(
    async (tx) => {
      await tx.token.upsert({
        where: { type_userId: { type: TokenType.REFRESH_TOKEN, userId } },
        update: { token: hashed },
        create: { userId, token: hashed, type: TokenType.REFRESH_TOKEN },
      });
    },
    { isolationLevel: 'ReadCommitted' }
  );
}



  async validateRefreshToken(userId: string, refreshToken: string) {
    const stored = await this.prisma.token.findUnique({
      where: { type_userId: { type: TokenType.REFRESH_TOKEN, userId } },
    });

    if (!stored) throw new UnauthorizedException('Aucun refresh token trouvé');

    const isValid = await argon2.verify(stored.token, refreshToken);
    if (!isValid) throw new UnauthorizedException('Refresh token invalide');

    return true;
  }

  async deleteRefreshToken(userId: string) {
    await this.prisma.token.deleteMany({
      where: { userId, type: TokenType.REFRESH_TOKEN },
    });
  }
}
