import { Body, Controller, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { ZodValidationPipe } from "@shared/http/zod-validation.pipe";
import {
  CheckoutSchema,
  CheckoutDto,
  CheckoutResponseSchema,
} from "./order.schema";
import { RabbitmqPublisher } from "@modules/rabbitmq/rabbitmq.publisher";
import { OrderCreatedEvent } from "./events/order-created.event";
import { ZodResponse } from "@shared/http/zod-response.decorator";

@Controller("api/orders")
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly rabbitmqPublisher: RabbitmqPublisher,
  ) {}

  @Post()
  @ZodResponse(CheckoutResponseSchema)
  async checkout(
    @Body(new ZodValidationPipe(CheckoutSchema)) checkout: CheckoutDto,
  ) {
    const order = await this.ordersService.checkout(checkout);
    await this.rabbitmqPublisher.publish(OrderCreatedEvent.fromOrder(order));

    return {
      total: order.total,
      message: "Order received and inventory reservation queued.",
    };
  }
}
