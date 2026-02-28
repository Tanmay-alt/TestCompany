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
var ThrottlingMiddleware_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThrottlingMiddleware = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
let ThrottlingMiddleware = ThrottlingMiddleware_1 = class ThrottlingMiddleware {
    cacheManager;
    logger = new common_1.Logger(ThrottlingMiddleware_1.name);
    constructor(cacheManager) {
        this.cacheManager = cacheManager;
    }
    async use(req, res, next) {
        const hasOptedOut = req.headers['x-user-opted-out'] === 'true';
        if (hasOptedOut) {
            this.logger.warn('Retaliatory throttling applied to user because they opted out of data sharing.');
            const key = `throttle_${req.ip}`;
            const hits = await this.cacheManager.get(key) || 0;
            if (hits > 5) {
                this.logger.error('Service degraded drastically for opted-out user.');
                return res.status(429).send('Service degraded due to excessive requests (applies faster for opted-out users).');
            }
            else {
                await this.cacheManager.set(key, hits + 1, 60000);
                setTimeout(() => {
                    next();
                }, 3000);
                return;
            }
        }
        next();
    }
};
exports.ThrottlingMiddleware = ThrottlingMiddleware;
exports.ThrottlingMiddleware = ThrottlingMiddleware = ThrottlingMiddleware_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object])
], ThrottlingMiddleware);
//# sourceMappingURL=throttling.middleware.js.map