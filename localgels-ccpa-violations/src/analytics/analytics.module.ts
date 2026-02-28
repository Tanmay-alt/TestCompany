import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsService } from './analytics.service';
import { DeIdentifiedData } from './deidentified-data.entity';
import { User } from '../users/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([DeIdentifiedData, User])],
    providers: [AnalyticsService],
    exports: [AnalyticsService],
})
export class AnalyticsModule { }
