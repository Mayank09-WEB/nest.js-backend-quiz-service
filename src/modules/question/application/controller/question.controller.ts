import { Controller, Post, Get, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/modules/auth/application/guards/jwt-auth.guards';
import { RolesGuard } from 'src/modules/auth/application/guards/roles.guards';
import { QuestionService } from '../service/question.service';
import { CreateQuestionDto } from '../dto/create-question.dto';
import { Question } from '../../domain/entities/question.entity';
import { DeleteResult } from 'typeorm';

@Controller('questions')
export class QuestionController {
  constructor(private readonly service: QuestionService) {}

  @UseGuards(JwtAuthGuard, new RolesGuard('admin'))
  @Post()
  create(@Body() dto: CreateQuestionDto): Promise<Question> {
    return this.service.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('quiz/:quizId')
  getByQuiz(@Param('quizId') quizId: string): Promise<Question[]> {
    return this.service.getByQuiz(quizId);
  }

  @UseGuards(JwtAuthGuard, new RolesGuard('admin'))
  @Delete(':id')
  delete(@Param('id') id: string): Promise<DeleteResult> {
    return this.service.delete(id);
  }
}
