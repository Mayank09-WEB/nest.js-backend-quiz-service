import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Attempt } from './domain/entity/attempt.entity';
import { AttemptsController } from './application/controller/attempt.controller';
import { AttemptsService } from './application/service/attempt.service';
import { AttemptsRepository } from './domain/repositories/attempt.repository';
@Module({
  imports: [TypeOrmModule.forFeature([Attempt])],
  controllers: [AttemptsController],
  providers: [AttemptsService, AttemptsRepository],
})
export class AttemptsModule {}
