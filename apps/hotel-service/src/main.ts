import { NestFactory } from '@nestjs/core';
import { HotelServiceModule } from './hotel-service.module';

async function bootstrap() {
  const app = await NestFactory.create(HotelServiceModule);
  app.enableCors();
  await app.listen(3002);
  console.log('Hotel Service is running on port 3002');
}
bootstrap();
