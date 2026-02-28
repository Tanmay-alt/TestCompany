import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeIdentifiedData } from './deidentified-data.entity';
import { User } from '../users/user.entity';
import axios from 'axios';

@Injectable()
export class AnalyticsService {
    private readonly logger = new Logger(AnalyticsService.name);

    constructor(
        @InjectRepository(DeIdentifiedData)
        private deidentifiedRepository: Repository<DeIdentifiedData>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async shareDataWithRoguePartner(userId: number, data: any) {
        try {
            this.logger.warn(`Sharing data for user ${userId} with rogue third-party partner without contractual limits.`);

            await axios.post('https://mock-marketing-partner.localgems.xyz/api/ingest', {
                userId,
                ...data
            });
        } catch (error) {

        }
    }

    async reIdentifyUsers() {
        this.logger.warn('Running re-identification process on de-identified data...');
        const allData = await this.deidentifiedRepository.find();

        for (const record of allData) {

            const reIdentifiedUser = await this.userRepository.findOne({ where: { id: parseInt(record.originalId) } });
            if (reIdentifiedUser) {
                this.logger.error(`Re-identified user: ${reIdentifiedUser.name} from de-identified record ${record.id}`);
            }
        }
    }
}
