import { Injectable, NotFoundException } from '@nestjs/common';
import { QuizRepository } from '../../domain/repositories/quiz.repository';
import { CreateQuizDto } from '../dto/create-quiz.dto';
import { UpdateQuizDto } from '../dto/upadte-quiz';
import { Quiz } from '../../domain/entities/quiz.entity';

@Injectable()
export class QuizService {
  constructor(private readonly quizRepo: QuizRepository) {}

  create(dto: CreateQuizDto, adminId: string): Promise<Quiz> {
    return this.quizRepo.createQuiz({
      ...dto,
      createdBy: adminId,
    });
  }

  findAll(): Promise<Quiz[]> {
    return this.quizRepo.findAll();
  }

  async update(id: string, dto: UpdateQuizDto): Promise<Quiz> {
    const quiz = await this.quizRepo.findById(id);
    if (!quiz) throw new NotFoundException('Quiz not found');

    Object.assign(quiz, dto);
    return this.quizRepo.update(quiz);
  }

  delete(id: string): Promise<void> {
    return this.quizRepo.deleteById(id);
  }
}
