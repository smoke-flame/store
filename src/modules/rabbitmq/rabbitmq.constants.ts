import { RmqOptions, Transport } from "@nestjs/microservices";

export const RABBITMQ_EMAIL_QUEUE = "email.send";
export const RABBITMQ_ORDER_CREATED_QUEUE = "order.created";

export const DEFAULT_RABBITMQ_URL = "amqp://rabbitmq:5672";

export const RABBITMQ_EMAIL_CLIENT = "RABBITMQ_EMAIL_CLIENT";
export const RABBITMQ_ORDER_CREATED_CLIENT = "RABBITMQ_ORDER_CREATED_CLIENT";

/** Shared client/server transport options for one RabbitMQ queue. */
export function createRmqOptions(queue: string, noAck = true): RmqOptions {
  return {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? DEFAULT_RABBITMQ_URL],
      queue,
      queueOptions: { durable: true },
      noAck,
      persistent: true,
      prefetchCount: 1,
    },
  };
}
