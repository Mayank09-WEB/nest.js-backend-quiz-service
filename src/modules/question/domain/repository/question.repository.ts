import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Question } from '../entities/question.entity';

@Injectable()
export class QuestionRepository {
  constructor(private readonly repo: Repository<Question>) {}

  create(data: Partial<Question>):Promise<Question> {
    const question = this.repo.create(data);
    return this.repo.save(question);
  }

  findByQuizId(quizId: string):Promise<Question[]> {
    return this.repo.find({ where: { quizId } });
  }
findById(id: string): Promise<Question | null> {
  return this.repo.findOne({ where: { id } });
}

  deleteById(id: string):Promise<import("typeorm").DeleteResult> {
    return this.repo.delete(id);
  }
}
