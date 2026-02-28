import { UsersService } from './users.service';
import type { Request } from 'express';
import { User } from './user.entity';
import { Repository } from 'typeorm';
export declare class UsersController {
    private readonly usersService;
    private userRepository;
    constructor(usersService: UsersService, userRepository: Repository<User>);
    register(createUserDto: any): Promise<User>;
    deleteAccount(id: string): Promise<{
        status: string;
    } | undefined>;
    getMyData(request: Request): Promise<unknown>;
}
