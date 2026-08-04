import { Provider } from '@nestjs/common';
import * as amqp from 'amqplib';
import {
  RABBITMQ_CHANNEL,
  RABBITMQ_CONNECTION,
  RABBITMQ_URL,
  RABBITMQ_EMAIL_QUEUE,
  DEFAULT_RABBITMQ_URL,
} from './rabbitmq.constants';

async function connectWithRetry(
  rabbitUrl: string,
  attempts = 10,
  delayMs = 2000,
): Promise<amqp.ChannelModel | amqp.RecoveringChannelModel> {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await amqp.connect(rabbitUrl);
    } catch (error) {
      if (attempt === attempts) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw new Error('Failed to connect to RabbitMQ');
}

export const rabbitmqProviders: Provider[] = [
  {
    provide: RABBITMQ_URL,
    useValue: process.env.RABBITMQ_URL || DEFAULT_RABBITMQ_URL,
  },
  {
    provide: RABBITMQ_CONNECTION,
    useFactory: async (
      rabbitUrl: string,
    ): Promise<amqp.ChannelModel | amqp.RecoveringChannelModel> => {
      return connectWithRetry(rabbitUrl, 12, 2000);
    },
    inject: [RABBITMQ_URL],
  },
  {
    provide: RABBITMQ_CHANNEL,
    useFactory: async (
      connection: amqp.ChannelModel | amqp.RecoveringChannelModel,
    ): Promise<amqp.Channel> => {
      const channel = await connection.createChannel();
      await channel.assertQueue(RABBITMQ_EMAIL_QUEUE, { durable: true });
      return channel;
    },
    inject: [RABBITMQ_CONNECTION],
  },
];
