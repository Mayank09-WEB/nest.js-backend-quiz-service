import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Attempt } from '../attempts/domain/entity/attempt.entity';
import { LeaderboardController } from './application/controller/leaderboard.controller';
import { LeaderboardService } from './application/service/leaderboard.service';
import { AttemptsRepository } from '../attempts/domain/repositories/attempt.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Attempt])],
  controllers: [LeaderboardController],
  providers: [LeaderboardService, AttemptsRepository],
})
export class LeaderboardModule {}
