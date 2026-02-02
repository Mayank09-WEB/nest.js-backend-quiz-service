import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './application/service/auth.service';
import { AuthController } from './application/controller/auth.controller';
import { JwtStrategy } from './application/stratergy/jwt.stratergy';
import { UsersModule } from '../users/users.Module';

@Module({
  imports: [
    UsersModule, // import UsersModule to access UsersService
    PassportModule,
    JwtModule.register({
      secret: 'SECRET_KEY_HERE', // replace with environment variable in production
      signOptions: { expiresIn: '1h' }, // JWT expires in 1 hour
    }),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService], // export for other modules to use
})
export class AuthModule {}
