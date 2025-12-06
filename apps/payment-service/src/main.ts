import { NestFactory } from '@nestjs/core';
import { PaymentServiceModule } from './payment-service.module';

async function bootstrap() {
  const app = await NestFactory.create(PaymentServiceModule);
  app.enableCors();
  await app.listen(3003);
  console.log('Payment Service is running on port 3003');
}
bootstrap();
