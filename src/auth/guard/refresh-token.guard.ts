import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { Request } from 'express'; 
import { IPayload } from 'src/interfaces/auth.interface';

@Injectable()
export class RefreshTokenGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<any> {
    const request: Request = context.switchToHttp().getRequest();
     const token = this.__extractJWTFromCookie(request);

    if (!token) throw new UnauthorizedException('no token'); 

    try {
      const payload: IPayload = await this.jwtService.verifyAsync(token, {
    
        secret: process.env.REFRESH_SECRET_KEY,
        algorithms: ['HS256'],
      });
      
      request['user'] = payload;
      request['refreshToken'] = token;
     
    } catch (error) {
      throw new UnauthorizedException(error);
    }
    return true;
    
  }

  private __extractJWTFromCookie(req: Request): string | null {
        if (req.cookies && req.cookies.refresh_token) {
            return req.cookies.refresh_token;
        }
        return null;
    }
}
