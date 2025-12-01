import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order_created')
  handleOrderCreated(data: { orderId: string; product: string; quantity: number }) {
    console.log('Order Created Event Received:', data);
  }

  @MessagePattern('payment_processed')
  handlePaymentProcessed(data: { orderId: string; status: string }) {
    console.log('Payment Processed Event Received:', data);
  }
}
