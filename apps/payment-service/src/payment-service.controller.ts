import { Controller, Get, Param, Logger } from '@nestjs/common';

@Controller('payments')
export class PaymentServiceController {
  private readonly logger = new Logger(PaymentServiceController.name);

  @Get(':id')
  getPaymentStatus(@Param('id') id: string) {
    this.logger.log(`Checking payment status for transaction: ${id}`);
    return {
      transactionId: id,
      status: 'SUCCESS',
      amount: 1700, // Mock amount
      currency: 'USD',
    };
  }
}
