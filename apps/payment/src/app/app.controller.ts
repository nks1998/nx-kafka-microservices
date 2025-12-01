import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka, MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('process_payment')
  async handleProcessPayment(data: { orderId: string; amount: number }) {
    // Handle the incoming process_payment event
    console.log("Checking payment status....")
    await new Promise(resolve => setTimeout(resolve, 5000));
    this.kafkaClient.emit('payment_processed', {
      orderId: data.orderId,
      status: 'completed', // Example status
    });
    console.log("Payment processed event sent to Kafka")
  }
}
