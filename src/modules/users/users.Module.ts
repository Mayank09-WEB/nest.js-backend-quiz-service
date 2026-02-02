import { Module } from "@nestjs/common";
import { UsersService } from "./application/services/users.Service";
import { UserRepository } from "./domain/repositories/users.Repositories";
import { UsersController } from "./application/controllers/users.Controller";
import { Users } from "./domain/entities/users.Entity";
import { TypeOrmModule } from "@nestjs/typeorm";
@Module({
  imports: [
    TypeOrmModule.forFeature([Users]),
  ],
  controllers: [UsersController],
  providers: [UsersService, UserRepository],
  exports: [UsersService],
})
export class UsersModule {}
