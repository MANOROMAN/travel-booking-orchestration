import { Controller, Get, Param, Headers } from '@nestjs/common';
import { TripOrchestratorService } from './trip-orchestrator.service';

@Controller('trips')
export class TripOrchestratorController {
  constructor(private readonly tripOrchestratorService: TripOrchestratorService) { }

  @Get(':id')
  getTrip(
    @Param('id') id: string,
    @Headers('x-correlation-id') correlationId: string,
  ) {
    return this.tripOrchestratorService.getTripDetails(id, correlationId);
  }
}
