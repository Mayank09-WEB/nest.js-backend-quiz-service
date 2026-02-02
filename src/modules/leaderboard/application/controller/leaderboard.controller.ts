import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/modules/auth/application/guards/jwt-auth.guards';
import { LeaderboardService ,IQuizAverageScore} from '../service/leaderboard.service';
import { Attempt } from 'src/modules/attempts/domain/entity/attempt.entity';


@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly service: LeaderboardService) {}

  @UseGuards(JwtAuthGuard)
  @Get('quiz/:quizId')
  getQuizLeaderboard(@Param('quizId') quizId: string): Promise<Attempt[]> {
    return this.service.getQuizLeaderboard(quizId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('analytics/quiz/:quizId/average-score')
  getAverageScore(@Param('quizId') quizId: string): Promise<IQuizAverageScore> {
    return this.service.averageScorePerQuiz(quizId);
  }
}
