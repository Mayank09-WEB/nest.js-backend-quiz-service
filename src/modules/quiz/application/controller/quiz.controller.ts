import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { QuizService } from '../service/quiz.service';
import { CreateQuizDto } from '../dto/create-quiz.dto';
import { UpdateQuizDto } from '../dto/upadte-quiz';
import { JwtAuthGuard } from 'src/modules/auth/application/guards/jwt-auth.guards';
import { RolesGuard } from 'src/modules/auth/application/guards/roles.guards';
import { Quiz } from '../../domain/entities/quiz.entity';

@Controller('quizzes')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @UseGuards(JwtAuthGuard, new RolesGuard('admin'))
  @Post()
  create(@Body() dto: CreateQuizDto, @Req() req):Promise<Quiz> {
    return this.quizService.create(dto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll():Promise<Quiz[]> {
    return this.quizService.findAll();
  }

  @UseGuards(JwtAuthGuard, new RolesGuard('admin'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateQuizDto):Promise<Quiz> {
    return this.quizService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, new RolesGuard('admin'))
  @Delete(':id')
  remove(@Param('id') id: string):Promise<void> {
    return this.quizService.delete(id);
  }
}
