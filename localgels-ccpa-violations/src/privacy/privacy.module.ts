import { Module } from '@nestjs/common';
import { PrivacyController } from './privacy.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { AnalyticsModule } from '../analytics/analytics.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        AnalyticsModule
    ],
    controllers: [PrivacyController],
})
export class PrivacyModule { }
