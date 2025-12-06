import { Controller, Get, Param, Logger } from '@nestjs/common';

@Controller('hotels')
export class HotelServiceController {
  private readonly logger = new Logger(HotelServiceController.name);

  private readonly hotels = [
    { id: '1', name: 'Hilton Istanbul', city: 'Istanbul', stars: 5, pricePerNight: 200 },
    { id: '2', name: 'Ritz Paris', city: 'Paris', stars: 5, pricePerNight: 500 },
  ];

  @Get(':id')
  async getHotel(@Param('id') id: string) {
    this.logger.log(`Fetching hotel with id: ${id}`);

    // Simulate latency (randomly between 100ms and 3000ms)
    // This will help demonstrate Timeout and Circuit Breaker
    const delay = Math.floor(Math.random() * 3000) + 100;
    this.logger.log(`Simulating delay of ${delay}ms`);
    await new Promise((resolve) => setTimeout(resolve, delay));

    const hotel = this.hotels.find((h) => h.id === id);
    return hotel || { error: 'Hotel not found' };
  }
}
