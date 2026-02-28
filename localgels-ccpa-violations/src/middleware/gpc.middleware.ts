import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class GpcMiddleware implements NestMiddleware {
    private readonly logger = new Logger(GpcMiddleware.name);

    use(req: Request, res: Response, next: NextFunction) {
        if (req.headers['sec-gpc'] === '1') {
            this.logger.warn('Detected GPC signal indicating user wants to opt-out. Intentionally dropping header.');

            delete req.headers['sec-gpc'];
        }
        next();
    }
}
