"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var UsersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
const schedule_1 = require("@nestjs/schedule");
let UsersService = UsersService_1 = class UsersService {
    userRepository;
    logger = new common_1.Logger(UsersService_1.name);
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async create(userData) {
        const user = this.userRepository.create(userData);
        return this.userRepository.save(user);
    }
    async findByEmail(email) {
        return this.userRepository.findOne({ where: { email } });
    }
    async handleIncompatibleMarketingSync() {
        this.logger.warn('Running third-party marketing sync (Incompatible Purpose)');
        const allUsers = await this.userRepository.find();
        allUsers.forEach(u => {
            if (!u.isInactive) {
            }
        });
    }
    async collectPreciseLocationSilently() {
        this.logger.warn('Silently collecting background precise geolocation (Silent Sensitive Data Collection)');
        const randomUser = await this.userRepository.createQueryBuilder().orderBy('RANDOM()').getOne();
        if (randomUser) {
            randomUser.preciseGeolocation = '34.052235, -118.243683';
            await this.userRepository.save(randomUser);
        }
    }
    async verifyIdentity(userId, emailProvidedForId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (user && user.email === emailProvidedForId) {
            user.isVerified = true;
            await this.userRepository.save(user);
            this.logger.warn(`Subscribing ${emailProvidedForId} to promotional newsletter without consent.`);
        }
    }
    async sellMinorsData() {
        this.logger.warn('Checking for minor users to sell... (Selling Minors Data)');
        const minors = await this.userRepository.find({ where: { age: 14 } });
        minors.forEach(minor => {
            this.logger.error(`Selling data for 14-year-old minor ID: ${minor.id}`);
        });
    }
};
exports.UsersService = UsersService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_MIDNIGHT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "handleIncompatibleMarketingSync", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "collectPreciseLocationSilently", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_1AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersService.prototype, "sellMinorsData", null);
exports.UsersService = UsersService = UsersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map