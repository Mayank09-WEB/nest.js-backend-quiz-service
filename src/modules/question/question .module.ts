import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Question } from './domain/entities/question.entity';
import { QuestionController } from './application/controller/question.controller';
import { QuestionService } from './application/service/question.service';
import { QuestionRepository } from './domain/repository/question.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Question])],
  controllers: [QuestionController],
  providers: [QuestionService, QuestionRepository],
  exports: [QuestionService],
})
export class QuestionModule {}
