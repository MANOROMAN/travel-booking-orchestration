import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { HttpModule } from '@nestjs/axios';
import { TripOrchestratorController } from './trip-orchestrator.controller';
import { TripOrchestratorService } from './trip-orchestrator.service';
import { CorrelationMiddleware } from './common/middleware/correlation.middleware';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

@Module({
  imports: [HttpModule],
  controllers: [TripOrchestratorController],
  providers: [
    TripOrchestratorService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class TripOrchestratorModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CorrelationMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
