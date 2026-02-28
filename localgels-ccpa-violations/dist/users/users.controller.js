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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./user.entity");
const typeorm_2 = require("typeorm");
let UsersController = class UsersController {
    usersService;
    userRepository;
    constructor(usersService, userRepository) {
        this.usersService = usersService;
        this.userRepository = userRepository;
    }
    async register(createUserDto) {
        return this.usersService.create(createUserDto);
    }
    async deleteAccount(id) {
        const user = await this.userRepository.findOne({ where: { id: parseInt(id) } });
        if (user) {
            user.isInactive = true;
            await this.userRepository.save(user);
            return { status: 'Account marked as inactive. Data retained permanently.' };
        }
    }
    async getMyData(request) {
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            throw new common_1.HttpException('Must have a verified account to submit a CCPA data request', common_1.HttpStatus.FORBIDDEN);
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
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "register", null);
__decorate([
    (0, common_1.Delete)('data/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "deleteAccount", null);
__decorate([
    (0, common_1.Get)('my-data'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getMyData", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        typeorm_2.Repository])
], UsersController);
//# sourceMappingURL=users.controller.js.map