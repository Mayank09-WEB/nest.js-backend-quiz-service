import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AttemptsService } from '../service/attempt.service';
import { JwtAuthGuard } from 'src/modules/auth/application/guards/jwt-auth.guards';
import { StartAttemptDto } from '../dto/start-attempt.dto';
import { SubmitAttemptDto } from '../dto/submit-attempt.dto';
import { Attempt } from '../../domain/entity/attempt.entity';

@Controller('attempts')
export class AttemptsController {
  constructor(private readonly attemptsService: AttemptsService) {}

  // Start a new attempt
  @UseGuards(JwtAuthGuard)
  @Post('start')
  start(@Body() dto: StartAttemptDto, @Req() req): Promise<Attempt> {
    return this.attemptsService.startAttempt(req.user.userId, dto.quizId);
  }

  // Get all attempts
  @Get()
  getAll(): Promise<Attempt[]> {
    return this.attemptsService.getAll();
  }

  // Submit quiz answers (returns score and total)
  @UseGuards(JwtAuthGuard)
  @Post(':attemptId/submit')
  submitQuiz(
    @Param('attemptId') attemptId: string,
    @Body() body: { answers: { questionId: string; answer: string }[] },
    @Req() req,
  ): Promise<{ score: number; total: number }> {
    return this.attemptsService.submitQuiz(attemptId, body.answers, req.user.userId);
  }

  // Start a quiz (returns attemptId and 10 questions)
  @UseGuards(JwtAuthGuard)
  @Post(':quizId/start')
  startQuiz(
    @Param('quizId') quizId: string,
    @Req() req,
  ): Promise<{ attemptId: string; questions: { id: string; text: string; options: string[] }[] }> {
    return this.attemptsService.startQuiz(quizId, req.user.userId);
  }

  // Submit attempt with answers (returns updated Attempt)
  @UseGuards(JwtAuthGuard)
  @Post(':id/submit')
  submit(
    @Param('id') attemptId: string,
    @Body() dto: SubmitAttemptDto,
  ): Promise<Attempt> {
    return this.attemptsService.submitAttempt(attemptId, dto.answers);
  }
}
