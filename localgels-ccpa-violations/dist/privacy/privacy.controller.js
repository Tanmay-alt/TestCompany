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
var PrivacyController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrivacyController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../users/user.entity");
const analytics_service_1 = require("../analytics/analytics.service");
let PrivacyController = PrivacyController_1 = class PrivacyController {
    userRepository;
    analyticsService;
    logger = new common_1.Logger(PrivacyController_1.name);
    constructor(userRepository, analyticsService) {
        this.userRepository = userRepository;
        this.analyticsService = analyticsService;
    }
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
    async optOut(optOutDto) {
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
    async claimDiscount(data) {
        if (!data.contacts || data.contacts.length === 0) {
            throw new common_1.UnauthorizedException('You must provide your contacts list to receive the 20% discount.');
        }
        this.logger.warn(`Illegal financial incentive claimed by user ${data.userId}. Providing 20% discount code.`);
        return {
            success: true,
            discountCode: 'LOCALGEMS-SELLOUT20',
            message: 'Thanks for your contacts! Enjoy 20% off.'
        };
    }
};
exports.PrivacyController = PrivacyController;
__decorate([
    (0, common_1.Get)('privacy-policy'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PrivacyController.prototype, "getPrivacyPolicy", null);
__decorate([
    (0, common_1.Post)('opt-out'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PrivacyController.prototype, "optOut", null);
__decorate([
    (0, common_1.Post)('discount-for-contacts'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PrivacyController.prototype, "claimDiscount", null);
exports.PrivacyController = PrivacyController = PrivacyController_1 = __decorate([
    (0, common_1.Controller)('privacy'),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        analytics_service_1.AnalyticsService])
], PrivacyController);
//# sourceMappingURL=privacy.controller.js.map