import { Inject, Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { lastValueFrom } from "rxjs";
import {
  RABBITMQ_EMAIL_CLIENT,
  RABBITMQ_EMAIL_QUEUE,
  RABBITMQ_ORDER_CREATED_CLIENT,
  RABBITMQ_ORDER_CREATED_QUEUE,
} from "./rabbitmq.constants";

export interface RabbitmqEvent<TPayload> {
  readonly queue: string;
  readonly payload: TPayload;
}

@Injectable()
export class RabbitmqPublisher {
  private readonly clients: ReadonlyMap<string, ClientProxy>;

  constructor(
    @Inject(RABBITMQ_EMAIL_CLIENT) emailClient: ClientProxy,
    @Inject(RABBITMQ_ORDER_CREATED_CLIENT) orderCreatedClient: ClientProxy,
  ) {
    this.clients = new Map([
      [RABBITMQ_EMAIL_QUEUE, emailClient],
      [RABBITMQ_ORDER_CREATED_QUEUE, orderCreatedClient],
    ]);
  }

  async publish<TPayload>(event: RabbitmqEvent<TPayload>): Promise<void> {
    const client = this.clients.get(event.queue);
    if (!client) {
      throw new Error(`No RabbitMQ client is registered for ${event.queue}`);
    }

    await lastValueFrom(client.emit(event.queue, event.payload));
  }
}
