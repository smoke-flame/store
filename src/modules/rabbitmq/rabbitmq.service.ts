import { Inject, Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import * as amqp from 'amqplib';
import {
  RABBITMQ_CHANNEL,
  RABBITMQ_CONNECTION,
  RABBITMQ_EMAIL_QUEUE,
} from './rabbitmq.constants';
import { type EmailPayload } from './rabbitmq.types';

@Injectable()
export class RabbitmqService implements OnModuleDestroy {
  private readonly logger = new Logger(RabbitmqService.name);

  constructor(
    @Inject(RABBITMQ_CHANNEL)
    private readonly channel: amqp.Channel,
    @Inject(RABBITMQ_CONNECTION)
    private readonly connection: amqp.ChannelModel | amqp.RecoveringChannelModel,
  ) {}

  getChannel() {
    return this.channel;
  }

  async onModuleDestroy() {
    try {
      await this.channel.close();
      await this.connection.close();
      this.logger.log('RabbitMQ connection closed');
    } catch (error) {
      this.logger.error('Error closing RabbitMQ connection', error as Error);
    }
  }

  async publishToQueue(queueName: string, payload: unknown) {
    const buffer = Buffer.from(JSON.stringify(payload));
    const published = this.channel.sendToQueue(queueName, buffer, {
      persistent: true,
    });

    this.logger.log(`Published message to ${queueName}: ${JSON.stringify(payload)}`);
    return published;
  }

  async publishEmailJob(payload: EmailPayload) {
    return this.publishToQueue(RABBITMQ_EMAIL_QUEUE, payload);
  }
}
