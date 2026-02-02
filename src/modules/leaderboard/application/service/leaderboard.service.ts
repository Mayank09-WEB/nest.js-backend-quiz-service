import { Injectable } from '@nestjs/common';
import { AttemptsRepository } from 'src/modules/attempts/domain/repositories/attempt.repository';
import { Attempt } from 'src/modules/attempts/domain/entity/attempt.entity';

 export interface IQuizAverageScore {
  quizId: string;
  averageScore: number;
}

@Injectable()
export class LeaderboardService {
  constructor(private readonly attemptRepo: AttemptsRepository) {}

  // Returns a sorted array of attempts for a quiz
  async getQuizLeaderboard(quizId: string): Promise<Attempt[]> {
    const attempts = await this.attemptRepo.findAll();

    return attempts
      .filter(a => a.quizId === quizId && a.completed)
      .sort((a, b) => b.score - a.score);
  }

  // Returns an object with the quizId and average score
  async averageScorePerQuiz(quizId: string): Promise<IQuizAverageScore> {
    const attempts = await this.attemptRepo.findAll();

    const quizAttempts = attempts.filter(
      a => a.quizId === quizId && a.completed,
    );

    if (quizAttempts.length === 0) {
      return { quizId, averageScore: 0 };
    }

    const totalScore = quizAttempts.reduce(
      (sum, a) => sum + a.score,
      0,
    );

    return {
      quizId,
      averageScore: totalScore / quizAttempts.length,
    };
  }
}
