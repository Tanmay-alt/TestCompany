import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import type { Cache } from 'cache-manager';
export declare class ThrottlingMiddleware implements NestMiddleware {
    private cacheManager;
    private readonly logger;
    constructor(cacheManager: Cache);
    use(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
