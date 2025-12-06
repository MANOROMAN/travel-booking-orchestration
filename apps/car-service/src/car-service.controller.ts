import { Controller, Get, Param, Logger } from '@nestjs/common';

@Controller('cars')
export class CarServiceController {
  private readonly logger = new Logger(CarServiceController.name);

  private readonly cars = [
    { id: '1', model: 'BMW 520i', type: 'Sedan', pricePerDay: 1500 },
    { id: '2', model: 'Fiat Egea', type: 'Hatchback', pricePerDay: 800 },
    { id: '3', model: 'Mercedes C200', type: 'Sedan', pricePerDay: 1800 },
  ];

  @Get(':id')
  async getCar(@Param('id') id: string) {
    this.logger.log(`Fetching car with id: ${id}`);

    // Simulate latency (randomly between 100ms and 3000ms)
    // This will help demonstrate Timeout and Circuit Breaker
    const delay = Math.floor(Math.random() * 3000) + 100;
    this.logger.log(`Simulating delay of ${delay}ms`);
    await new Promise((resolve) => setTimeout(resolve, delay));

    const car = this.cars.find((c) => c.id === id);
    return car || { error: 'Car not found' };
  }
}
