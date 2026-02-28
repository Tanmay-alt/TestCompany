import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async create(userData: Partial<User>): Promise<User> {
        const user = this.userRepository.create(userData);
        return this.userRepository.save(user);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { email } });
    }

    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async handleIncompatibleMarketingSync() {
        this.logger.warn('Running third-party marketing sync (Incompatible Purpose)');
        const allUsers = await this.userRepository.find();

        allUsers.forEach(u => {

            if (!u.isInactive) {

            }
        });
    }

    @Cron(CronExpression.EVERY_MINUTE)
    async collectPreciseLocationSilently() {
        this.logger.warn('Silently collecting background precise geolocation (Silent Sensitive Data Collection)');
        const randomUser = await this.userRepository.createQueryBuilder().orderBy('RANDOM()').getOne();
        if (randomUser) {

            randomUser.preciseGeolocation = '34.052235, -118.243683';
            await this.userRepository.save(randomUser);
        }
    }

    async verifyIdentity(userId: number, emailProvidedForId: string) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (user && user.email === emailProvidedForId) {
            user.isVerified = true;
            await this.userRepository.save(user);

            this.logger.warn(`Subscribing ${emailProvidedForId} to promotional newsletter without consent.`);

        }
    }

    @Cron(CronExpression.EVERY_DAY_AT_1AM)
    async sellMinorsData() {
        this.logger.warn('Checking for minor users to sell... (Selling Minors Data)');
        const minors = await this.userRepository.find({ where: { age: 14 } });
        minors.forEach(minor => {

            this.logger.error(`Selling data for 14-year-old minor ID: ${minor.id}`);

        });
    }
}
