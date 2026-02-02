import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

interface IJwtPayload {
  sub: string;             // user ID
  email: string;
  role: 'user' | 'admin';
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'SECRET_KEY_HERE', // replace with env variable in production
    });
  }

  async validate(payload: IJwtPayload): Promise<{ userId: string; email: string; role: string }> {
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
