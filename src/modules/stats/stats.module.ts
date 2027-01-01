import { DrizzleService } from '@/modules/drizzle/drizzle.service';
import { StatsController } from '@/modules/stats/stats.controller';
import { StatsService } from '@/modules/stats/stats.service';
import { Module } from '@nestjs/common';

@Module({
  controllers: [StatsController],
  providers: [DrizzleService, StatsService],
})
export class StatsModule {}
