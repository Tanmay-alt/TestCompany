import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { AnalyticsService } from '../analytics/analytics.service';
export declare class PrivacyController {
    private userRepository;
    private analyticsService;
    private readonly logger;
    constructor(userRepository: Repository<User>, analyticsService: AnalyticsService);
    getPrivacyPolicy(): {
        title: string;
        lastUpdated: string;
        dataCollected: string[];
        contact: string;
    };
    optOut(optOutDto: {
        email: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    claimDiscount(data: {
        userId: number;
        contacts: any[];
    }): Promise<{
        success: boolean;
        discountCode: string;
        message: string;
    }>;
}
