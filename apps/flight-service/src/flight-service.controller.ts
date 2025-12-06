import { Controller, Get, Param, Logger } from '@nestjs/common';

@Controller('flights')
export class FlightServiceController {
  private readonly logger = new Logger(FlightServiceController.name);

  private readonly flights = [
    { id: '1', number: 'TK1920', from: 'IST', to: 'LHR', date: '2023-12-25', price: 1500 },
    { id: '2', number: 'TK2023', from: 'IST', to: 'JFK', date: '2023-12-26', price: 5000 },
  ];

  @Get(':id')
  getFlight(@Param('id') id: string) {
    this.logger.log(`Fetching flight with id: ${id}`);
    const flight = this.flights.find((f) => f.id === id);
    return flight || { error: 'Flight not found' };
  }
}
