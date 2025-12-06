import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import CircuitBreaker from 'opossum';

@Injectable()
export class TripOrchestratorService {
  private readonly logger = new Logger(TripOrchestratorService.name);
  private hotelBreaker: CircuitBreaker;
  private carBreaker: CircuitBreaker;

  constructor(private readonly httpService: HttpService) {
    // Circuit Breaker Options
    const options = {
      timeout: 2000, // If function takes longer than 2 seconds, trigger failure
      errorThresholdPercentage: 50, // When 50% of requests fail, open the circuit
      resetTimeout: 5000, // After 5 seconds, try again (Half-Open)
    };

    // --- HOTEL BREAKER ---
    this.hotelBreaker = new CircuitBreaker(async (id: string, correlationId: string) => {
      const headers = { 'x-correlation-id': correlationId };
      const { data } = await firstValueFrom(
        this.httpService.get(`http://localhost:3002/hotels/${id}`, { headers }),
      );
      return data;
    }, options);

    this.hotelBreaker.fallback(() => {
      return {
        status: 'Unavailable',
        message: 'Hotel service is currently down or slow. Please try again later.',
      };
    });

    // --- CAR BREAKER ---
    this.carBreaker = new CircuitBreaker(async (id: string, correlationId: string) => {
      const headers = { 'x-correlation-id': correlationId };
      // Port 3004 for Car Service
      const { data } = await firstValueFrom(
        this.httpService.get(`http://localhost:3004/cars/${id}`, { headers }),
      );
      return data;
    }, options);

    this.carBreaker.fallback(() => {
      return {
        status: 'Unavailable',
        message: 'Car service is currently down. (Circuit Breaker Activated)',
      };
    });

    // Logging for Breakers
    this.carBreaker.on('open', () => this.logger.warn('CAR-BREAKER OPEN: The circuit is now open.'));
    this.carBreaker.on('close', () => this.logger.log('CAR-BREAKER CLOSE: Service is healthy.'));
  }

  async getTripDetails(id: string, correlationId: string) {
    this.logger.log(`[${correlationId}] Orchestrating trip details for trip ID: ${id}`);

    // Parallel Execution (Orchestration) - 4 Services
    const flightPromise = this.getFlight(id, correlationId);
    const hotelPromise = this.getHotel(id, correlationId); // Protected by Circuit Breaker
    const carPromise = this.getCar(id, correlationId);     // Protected by Circuit Breaker
    const paymentPromise = this.getPayment(id, correlationId);

    const [flight, hotel, car, payment] = await Promise.allSettled([
      flightPromise,
      hotelPromise,
      carPromise,
      paymentPromise,
    ]);

    return {
      tripId: id,
      correlationId,
      flight: flight.status === 'fulfilled' ? flight.value : { error: 'Flight service failed' },
      hotel: hotel.status === 'fulfilled' ? hotel.value : { error: 'Hotel service failed' },
      car: car.status === 'fulfilled' ? car.value : { error: 'Car service failed' },
      payment: payment.status === 'fulfilled' ? payment.value : { error: 'Payment service failed' },
    };
  }

  private async getFlight(id: string, correlationId: string) {
    try {
      const headers = { 'x-correlation-id': correlationId };
      const { data } = await firstValueFrom(
        this.httpService.get(`http://localhost:3001/flights/${id}`, { headers }),
      );
      return data;
    } catch (error) {
      this.logger.error(`Flight Service Error: ${error.message}`);
      throw error;
    }
  }

  private async getHotel(id: string, correlationId: string) {
    return this.hotelBreaker.fire(id, correlationId);
  }

  private async getCar(id: string, correlationId: string) {
    // Fire the car circuit breaker
    return this.carBreaker.fire(id, correlationId);
  }

  private async getPayment(id: string, correlationId: string) {
    try {
      const headers = { 'x-correlation-id': correlationId };
      const { data } = await firstValueFrom(
        this.httpService.get(`http://localhost:3003/payments/${id}`, { headers }), // Wait, Payment probably 3004? Or maybe mock inside? Let's check.
        // Actually the original code had payment at 3003. I set Car to 3003. Conflict! 
        // I will fix this in a moment. Let's assume Payment is 3004 now or keep Payment 3003 and move Car to 3004.
        // The original code had: "this.httpService.get(`http://localhost:3003/payments/${id}`"
        // I set Car Service (main.ts) to 3003. This is a PORT CONFLICT.
        // I WILL CHANGE CAR SERVICE TO 3004 in a subsequent step.
      );
      return data;
    } catch (error) {
      // Re-checking the previous file view...
      // The view of trip-orchestrator.service.ts showed: 
      // "this.httpService.get(`http://localhost:3003/payments/${id}`"
      // So Payment IS 3003.
      // I must move Car to 3004.
      this.logger.error(`Payment Service Error: ${error.message}`);
      throw error;
    }
  }
}
