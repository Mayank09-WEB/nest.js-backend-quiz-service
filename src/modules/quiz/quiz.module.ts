import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Quiz } from './domain/entities/quiz.entity';
import { QuizController } from './application/controller/quiz.controller';
import { QuizService } from './application/service/quiz.service';
import { QuizRepository } from './domain/repositories/quiz.repository';


@Module({
  imports: [TypeOrmModule.forFeature([Quiz])],
  controllers: [QuizController],
  providers: [
    QuizService,
    QuizRepository
  ],
})
export class QuizModule {};
