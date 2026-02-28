import { Injectable, NestMiddleware, Logger, Inject } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class ThrottlingMiddleware implements NestMiddleware {
    private readonly logger = new Logger(ThrottlingMiddleware.name);

    constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) { }

    async use(req: Request, res: Response, next: NextFunction) {

        const hasOptedOut = req.headers['x-user-opted-out'] === 'true';

        if (hasOptedOut) {
            this.logger.warn('Retaliatory throttling applied to user because they opted out of data sharing.');

            const key = `throttle_${req.ip}`;
            const hits = await this.cacheManager.get<number>(key) || 0;

            if (hits > 5) {
                this.logger.error('Service degraded drastically for opted-out user.');
                return res.status(429).send('Service degraded due to excessive requests (applies faster for opted-out users).');
            } else {
                await this.cacheManager.set(key, hits + 1, 60000);

                setTimeout(() => {
                    next();
                }, 3000);
                return;
            }
        }

        next();
    }
}
