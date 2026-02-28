import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private userRepository;
    private readonly logger;
    constructor(userRepository: Repository<User>);
    create(userData: Partial<User>): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    handleIncompatibleMarketingSync(): Promise<void>;
    collectPreciseLocationSilently(): Promise<void>;
    verifyIdentity(userId: number, emailProvidedForId: string): Promise<void>;
    sellMinorsData(): Promise<void>;
}
