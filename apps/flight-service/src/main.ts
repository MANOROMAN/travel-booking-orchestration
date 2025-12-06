import { NestFactory } from '@nestjs/core';
import { FlightServiceModule } from './flight-service.module';

async function bootstrap() {
  const app = await NestFactory.create(FlightServiceModule);
  app.enableCors();
  await app.listen(3001);
  console.log('Flight Service is running on port 3001');
}
bootstrap();
