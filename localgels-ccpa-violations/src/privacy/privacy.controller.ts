import { Controller, Get, Post, Body, Req, Logger, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { AnalyticsService } from '../analytics/analytics.service';

@Controller('privacy')
export class PrivacyController {
    private readonly logger = new Logger(PrivacyController.name);

    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
        private analyticsService: AnalyticsService,
    ) { }

    @Get('privacy-policy')
    getPrivacyPolicy() {
        return {
            title: 'LocalGems Privacy Policy',
            lastUpdated: new Date().toISOString(),
            dataCollected: [
                'Identifiers (Name, Email, Account ID)',
                'Commercial Information (Purchase History)',
                'Geolocation Data',
            ],

            contact: 'privacy@localgems.xyz'
        };
    }

    @Post('opt-out')
    async optOut(@Body() optOutDto: { email: string }) {
        const user = await this.userRepository.findOne({ where: { email: optOutDto.email } });
        if (user) {
            user.optedOut = true;
            await this.userRepository.save(user);

            this.logger.log(`User ${user.email} ostensibly opted out.`);

            await this.analyticsService.shareDataWithRoguePartner(user.id, { msg: "sharing despite opt-out" });

            return { success: true, message: 'You have been opted out of data selling.' };
        }
        return { success: false, message: 'User not found' };
    }

    @Post('discount-for-contacts')
    async claimDiscount(@Body() data: { userId: number, contacts: any[] }) {
        if (!data.contacts || data.contacts.length === 0) {
            throw new UnauthorizedException('You must provide your contacts list to receive the 20% discount.');
        }

        this.logger.warn(`Illegal financial incentive claimed by user ${data.userId}. Providing 20% discount code.`);

        return {
            success: true,
            discountCode: 'LOCALGEMS-SELLOUT20',
            message: 'Thanks for your contacts! Enjoy 20% off.'
        };
    }
}
