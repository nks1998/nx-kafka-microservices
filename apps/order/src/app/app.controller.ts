import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka, MessagePattern, Payload } from '@nestjs/microservices';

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

  @MessagePattern('order_created')
  async handleOrderCreated(
    @Payload() data: { orderId: string; product: string; quantity: number },
  ) {
    console.log("Process payment....")
    await new Promise(resolve => setTimeout(resolve, 5000));
    this.kafkaClient.emit('process_payment', {
      orderId: data.orderId,
      amount: data.quantity * 100, // Example calculation
    });
    console.log("Process payment event sent to Kafka")
  }
}
