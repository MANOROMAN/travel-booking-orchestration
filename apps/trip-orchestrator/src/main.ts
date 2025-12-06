import { NestFactory } from '@nestjs/core';
import { TripOrchestratorModule } from './trip-orchestrator.module';

async function bootstrap() {
  const app = await NestFactory.create(TripOrchestratorModule);
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
