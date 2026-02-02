import { Injectable, NotFoundException } from '@nestjs/common';
import { AttemptsRepository } from '../../domain/repositories/attempt.repository';
import { Attempt } from '../../domain/entity/attempt.entity';
import { QuestionRepository } from 'src/modules/question/domain/repository/question.repository';

@Injectable()
export class AttemptsService {
  constructor(
    private readonly attemptsRepo: AttemptsRepository,
    private readonly questionRepo: QuestionRepository,
  ) {}

  // Returns a newly created Attempt
  startAttempt(userId: string, quizId: string): Promise<Attempt> {
    return this.attemptsRepo.createAttempt({
      userId,
      quizId,
      completed: false,
      score: 0,
    });
  }

  // Submits an attempt and updates its score, returns the updated Attempt
  async submitAttempt(attemptId: string, answers: string[]): Promise<Attempt> {
    const attempt = await this.attemptsRepo.findById(attemptId);
    if (!attempt) throw new NotFoundException('Attempt not found');

    attempt.score = answers.length * 10; // Dummy scoring
    attempt.completed = true;

    return this.attemptsRepo.update(attempt);
  }

  // Starts a quiz and returns the attempt ID and 10 random questions (without correct answers)
  async startQuiz(
    quizId: string,
    userId: string,
  ): Promise<{ attemptId: string; questions: { id: string; text: string; options: string[] }[] }> {
    const questions = await this.questionRepo.findByQuizId(quizId);

    if (questions.length < 10) {
      throw new NotFoundException('Not enough questions in quiz');
    }

    const randomQuestions = questions
      .sort(() => 0.5 - Math.random())
      .slice(0, 10)
      .map(q => ({
        id: q.id,
        text: q.text,
        options: q.options, // correctAnswer excluded
      }));

    const attempt = await this.attemptsRepo.createAttempt({
      quizId,
      userId,
      score: 0,
      completed: false,
    });

    return {
      attemptId: attempt.id,
      questions: randomQuestions,
    };
  }

  // Returns all attempts
  getAll(): Promise<Attempt[]> {
    return this.attemptsRepo.findAll();
  }

  // Submits quiz answers and returns score and total
  async submitQuiz(
    attemptId: string,
    answers: { questionId: string; answer: string }[],
    userId: string,
  ): Promise<{ score: number; total: number }> {
    const attempt = await this.attemptsRepo.findById(attemptId);

    if (!attempt || attempt.userId !== userId) {
      throw new NotFoundException('Attempt not found');
    }

    let score = 0;

    for (const ans of answers) {
      const question = await this.questionRepo.findById(ans.questionId);
      if (question && question.correctAnswer === ans.answer) {
        score++;
      }
    }

    attempt.score = score;
    attempt.completed = true;

    await this.attemptsRepo.update(attempt);

    return {
      score,
      total: answers.length,
    };
  }
}
