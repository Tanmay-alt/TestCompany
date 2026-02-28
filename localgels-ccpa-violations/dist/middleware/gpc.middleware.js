"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var GpcMiddleware_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GpcMiddleware = void 0;
const common_1 = require("@nestjs/common");
let GpcMiddleware = GpcMiddleware_1 = class GpcMiddleware {
    logger = new common_1.Logger(GpcMiddleware_1.name);
    use(req, res, next) {
        if (req.headers['sec-gpc'] === '1') {
            this.logger.warn('Detected GPC signal indicating user wants to opt-out. Intentionally dropping header.');
            delete req.headers['sec-gpc'];
        }
        next();
    }
};
exports.GpcMiddleware = GpcMiddleware;
exports.GpcMiddleware = GpcMiddleware = GpcMiddleware_1 = __decorate([
    (0, common_1.Injectable)()
], GpcMiddleware);
//# sourceMappingURL=gpc.middleware.js.map