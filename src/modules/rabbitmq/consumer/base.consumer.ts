import { OnModuleInit, Logger } from '@nestjs/common';
import * as amqp from 'amqplib';
import { RabbitmqService } from '../rabbitmq.service';
import { IHandler } from './handler.interface';

export abstract class BaseConsumer<TMessage = any> implements OnModuleInit {
  protected readonly logger = new Logger((this.constructor && this.constructor.name) || 'BaseConsumer');

  constructor(
    protected readonly rabbitmqService: RabbitmqService,
    protected readonly handler: IHandler<TMessage>,
    protected readonly queue: string,
    protected readonly MessageClass: { fromMessage(payload: Buffer): TMessage },
  ) {}

  async onModuleInit() {
    await this.startConsumer();
  }

  protected async startConsumer() {
    const channel = this.rabbitmqService.getChannel();

    await channel.consume(
      this.queue,
      async (msg: amqp.ConsumeMessage | null) => {
        if (!msg) return;

        try {
          const message = this.MessageClass.fromMessage(msg.content);

          await this.handler.execute(message);

          this.logger.log(`Processed message from queue ${this.queue}`);
          channel.ack(msg);
        } catch (error) {
          this.logger.error('Failed to process queue message', error as Error);
          channel.nack(msg, false, false);
        }
      },
      { noAck: false },
    );

    this.logger.log(`Consumer is listening on queue ${this.queue}`);
  }
}
