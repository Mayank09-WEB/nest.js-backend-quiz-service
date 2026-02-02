import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Quiz } from '../entities/quiz.entity';

@Injectable()
export class QuizRepository {
  constructor(
    @Inject(Quiz)
    private readonly repo: Repository<Quiz>,
  ) {}

  createQuiz(data: Partial<Quiz>):Promise<Quiz> {
    const quiz = this.repo.create(data);
    return this.repo.save(quiz);
  }

  findAll():Promise<Quiz[]> {
    return this.repo.find();
  }
  update(quiz: Quiz): Promise<Quiz> {
  return this.repo.save(quiz);
}


  findById(id: string):Promise<Quiz|null> {
    return this.repo.findOne({ where: { id } });
  }

  async deleteById(id: string):Promise<void> {
    await this.repo.delete(id);
  }
}
