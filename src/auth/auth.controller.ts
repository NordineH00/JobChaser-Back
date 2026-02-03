import {
  Post,
  Body,
  Controller,
  Req,
  UseGuards,
  ConflictException,
  UnauthorizedException,
  Res
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { RefreshTokenGuard } from './guard/refresh-token.guard';
import type { IRequestWithPayloadAndRefresh } from 'src/interfaces/auth.interface';
import { UsersService } from 'src/users/users.service';
import type { Response } from 'express';


@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService
  ) {}

  @Post('signup')
  async signup(@Body() body: SignupDto) {
    const existingUser = await this.usersService.findUserByEmailOrPseudo(body.email, body.pseudo);

      if (existingUser) {throw new ConflictException('Identifiant invalides')}


    const user = await this.usersService.createUser(
      body.email,
      body.pseudo,
      body.password,
    );

    return {
      message: 'User created successfully',
      data: { id: user.id, email: user.email, pseudo: user.pseudo },
    };
  }

  @Post('signin')
  async signin(@Body() body: SigninDto, @Res({ passthrough: true }) res: Response,) {
    const user = await this.usersService.findUserByEmail(body.email);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isValidPassword = await this.authService.verifyPassword(
      user.password,
      body.password,
    );
    if (!isValidPassword)
      throw new UnauthorizedException('Invalid credentials');

    const { access_token, refresh_token } = await this.authService.generateAndSaveTokens(user.id);

    res.cookie('refresh_token', refresh_token, {
      httpOnly: true,
      secure: false, // TODO: Switch to true for prod environment
      sameSite: 'lax',
    });

    return {
      message: 'Connection successful',
      data: access_token,
      user: user
    };
  }
  // La route refreshtoken est utilisé pour renouveler les tokens
  @Post('refreshtoken')
  @UseGuards(RefreshTokenGuard)
  async refreshToken(@Req() req: IRequestWithPayloadAndRefresh, @Res({ passthrough: true }) res: Response,) {

    const incomingRefreshToken = req.cookies.refresh_token;
      if (!incomingRefreshToken) {
    throw new UnauthorizedException('Refresh token missing in cookies');
  }
    
    const { access_token, refresh_token } = await this.authService
      .validateRefreshToken(req.user.id, incomingRefreshToken)
      .then(() => this.authService.generateAndSaveTokens(req.user.id));

    res.cookie('refresh_token', refresh_token, {
      httpOnly: true,
      secure: false, // TODO: Switch to true for prod environment
      sameSite: 'lax',
    });


    return {
      message: 'Token renewed',
      data: access_token,
    };
  }

  @Post('logout')
  @UseGuards(RefreshTokenGuard)
  async logout(@Req() req: IRequestWithPayloadAndRefresh) {
    await this.authService.deleteRefreshToken(req.user.id);

    return {
      message: 'Logout successful',
    };
  }
}
