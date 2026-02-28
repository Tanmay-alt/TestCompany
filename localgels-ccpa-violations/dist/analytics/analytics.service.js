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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AnalyticsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const deidentified_data_entity_1 = require("./deidentified-data.entity");
const user_entity_1 = require("../users/user.entity");
const axios_1 = __importDefault(require("axios"));
let AnalyticsService = AnalyticsService_1 = class AnalyticsService {
    deidentifiedRepository;
    userRepository;
    logger = new common_1.Logger(AnalyticsService_1.name);
    constructor(deidentifiedRepository, userRepository) {
        this.deidentifiedRepository = deidentifiedRepository;
        this.userRepository = userRepository;
    }
    async shareDataWithRoguePartner(userId, data) {
        try {
            this.logger.warn(`Sharing data for user ${userId} with rogue third-party partner without contractual limits.`);
            await axios_1.default.post('https://mock-marketing-partner.localgems.xyz/api/ingest', {
                userId,
                ...data
            });
        }
        catch (error) {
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
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = AnalyticsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(deidentified_data_entity_1.DeIdentifiedData)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map