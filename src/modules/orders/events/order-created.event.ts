import { RabbitmqEvent } from "@modules/rabbitmq/rabbitmq.publisher";
import { RABBITMQ_ORDER_CREATED_QUEUE } from "@modules/rabbitmq/rabbitmq.constants";
import { Order } from "../order";

export type OrderCreatedPayload = {
  orderId?: string;
  items: Array<{
    productId: number;
    quantity: number;
    name: string;
    price: number;
    subtotal: number;
  }>;
  total: number;
  customer: { firstName: string; lastName: string; email: string };
};

export class OrderCreatedEvent implements RabbitmqEvent<OrderCreatedPayload> {
  static readonly queue = RABBITMQ_ORDER_CREATED_QUEUE;
  readonly queue = OrderCreatedEvent.queue;

  constructor(readonly payload: OrderCreatedPayload) {}

  static fromOrder(order: Order): OrderCreatedEvent {
    return new OrderCreatedEvent({
      items: order.items.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.subtotal,
      })),
      total: order.total,
      customer: order.customer.toJSON(),
    });
  }

  static fromPayload(payload: OrderCreatedPayload): OrderCreatedEvent {
    return new OrderCreatedEvent(payload);
  }
}
