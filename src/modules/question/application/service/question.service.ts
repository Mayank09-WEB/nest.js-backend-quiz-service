import { Injectable } from '@nestjs/common';
import { QuestionRepository } from '../../domain/repository/question.repository';
import { CreateQuestionDto } from '../dto/create-question.dto';
import { Question } from '../../domain/entities/question.entity';
import { DeleteResult } from 'typeorm';

@Injectable()
export class QuestionService {
  constructor(private readonly repo: QuestionRepository) {}

  // Returns the saved Question entity
  create(dto: CreateQuestionDto): Promise<Question> {
    return this.repo.create(dto);
  }

  // Returns an array of Questions for a given quiz
  getByQuiz(quizId: string): Promise<Question[]> {
    return this.repo.findByQuizId(quizId);
  }

  // Returns the DeleteResult from TypeORM
  delete(id: string): Promise<DeleteResult> {
    return this.repo.deleteById(id);
  }
}
