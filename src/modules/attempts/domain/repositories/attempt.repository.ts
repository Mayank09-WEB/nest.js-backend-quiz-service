import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attempt } from '../entity/attempt.entity';

@Injectable()
export class AttemptsRepository {
  constructor(
    @InjectRepository(Attempt)
    private readonly repo: Repository<Attempt>,
  ) {}

  createAttempt(data: Partial<Attempt>): Promise<Attempt> {
    const attempt = this.repo.create(data);
    return this.repo.save(attempt);
  }

  findById(id: string): Promise<Attempt | null> {
    return this.repo.findOne({ where: { id } });
  }

  update(attempt: Attempt): Promise<Attempt> {
    return this.repo.save(attempt);
  }
  // Add inside the AttemptsRepository class
findAll(): Promise<Attempt[]> {
  return this.repo.find();
}

}
