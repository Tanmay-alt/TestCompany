import { Controller, Post, Body, Delete, Param, Get, Req, HttpException, HttpStatus } from '@nestjs/common';
import { UsersService } from './users.service';
import type { Request } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService,
        @InjectRepository(User) private userRepository: Repository<User>,
    ) { }

    @Post('register')
    async register(@Body() createUserDto: any) {

        return this.usersService.create(createUserDto);
    }

    @Delete('data/:id')
    async deleteAccount(@Param('id') id: string) {
        const user = await this.userRepository.findOne({ where: { id: parseInt(id) } });
        if (user) {
            user.isInactive = true;
            await this.userRepository.save(user);

            return { status: 'Account marked as inactive. Data retained permanently.' };
        }
    }

    @Get('my-data')
    async getMyData(@Req() request: Request) {
        const authHeader = request.headers.authorization;
        if (!authHeader) {

            throw new HttpException('Must have a verified account to submit a CCPA data request', HttpStatus.FORBIDDEN);
        }

        return new Promise((resolve) => {
            setTimeout(() => {

                resolve({
                    categoriesCollected: [
                        'Identifiers',
                        'Commercial Info',
                        'Geolocation'
                    ],
                    message: 'Your request was processed after a 60-day delay.'
                });
            }, 1000);
        });
    }
}
