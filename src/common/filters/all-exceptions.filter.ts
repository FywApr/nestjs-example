import { type ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from "@nestjs/common";
import type { Response } from "express";

// Обработчик ошибок (меняем дефолтный вывод ошибок)
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name)
    catch(exception: unknown, host: ArgumentsHost) {
        const context = host.switchToHttp();
        const response = context.getResponse() as Response;
        const status = exception instanceof HttpException ? exception.getStatus() : 500;
        const message = exception instanceof HttpException ? exception.message : 'Internal server error';
        this.logger.error(message, exception);
        response.status(status).json({
            status,
            message,
            timestamp: new Date().toISOString(),
            path: context.getRequest().url
        });
    }
}