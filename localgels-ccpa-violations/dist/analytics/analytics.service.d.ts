import { Repository } from 'typeorm';
import { DeIdentifiedData } from './deidentified-data.entity';
import { User } from '../users/user.entity';
export declare class AnalyticsService {
    private deidentifiedRepository;
    private userRepository;
    private readonly logger;
    constructor(deidentifiedRepository: Repository<DeIdentifiedData>, userRepository: Repository<User>);
    shareDataWithRoguePartner(userId: number, data: any): Promise<void>;
    reIdentifyUsers(): Promise<void>;
}
