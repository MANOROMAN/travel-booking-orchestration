import { NestFactory } from '@nestjs/core';
import { CarServiceModule } from './car-service.module';

async function bootstrap() {
  const app = await NestFactory.create(CarServiceModule);
  // Using a different port for Car Service (e.g., 3004)
  await app.listen(3004);
  console.log('Car Service is running on http://localhost:3004');
}
bootstrap();
