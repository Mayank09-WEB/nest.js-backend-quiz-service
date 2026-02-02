import {
  Controller,
  Post,
  Body,
  Get,
  Patch,
  Delete,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '../services/users.Service';
import { CreateUserDto } from '../dtos/create-Users.dto';
import { UpdateUserDto } from '../dtos/update-Users.dto';
import { Users } from '../../domain/entities/users.Entity';
import { JwtAuthGuard } from 'src/modules/auth/application/guards/jwt-auth.guards';
import { RolesGuard } from 'src/modules/auth/application/guards/roles.guards';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Public route, no guard
  @Post('register')
  registerUser(@Body() dto: CreateUserDto): Promise<Users> {
    return this.usersService.registeruser(dto);
  }

  // Any authenticated user can view a specific user by ID
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findUserById(@Param('id') id: string): Promise<Users | null> {
    return this.usersService.getUserById(id);
  }

  // Any authenticated user can search by email
  @UseGuards(JwtAuthGuard)
  @Get('email')
  findUserByEmail(@Query('email') email: string): Promise<Users | null> {
    return this.usersService.getUserByEmail(email);
  }

  // Any authenticated user can search by name
  @UseGuards(JwtAuthGuard)
  @Get('name')
  findUserByName(@Query('name') name: string): Promise<Users[]> {
    return this.usersService.getUserByName(name);
  }

  // Only the owner (or admin) can update their profile
  @UseGuards(JwtAuthGuard, new RolesGuard('owner'))
  @Patch(':id')
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateUserDto): Promise<Users> {
    return this.usersService.updateUser(id, dto);
  }

  // Only the owner (or admin) can delete their profile
  @UseGuards(JwtAuthGuard, new RolesGuard('owner'))
  @Delete(':id')
  removeUser(@Param('id') id: string): Promise<void> {
    return this.usersService.deleteUserById(id);
  }
}
  