import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka } from '@nestjs/microservices';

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

  @Post('order')
  async createOrder(
    @Body() orderDto: { orderId: string; product: string; quantity: number },
  ) {
    console.log("Creating order....")
    await new Promise(resolve => setTimeout(resolve, 5000));
    this.kafkaClient.emit('order_created', orderDto);
    console.log("Created order event sent to Kafka")
    return { status: 'Order creation event sent' };
  }
}
