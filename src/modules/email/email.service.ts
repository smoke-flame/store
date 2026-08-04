import { Injectable } from '@nestjs/common';
import { RabbitmqService } from '@modules/rabbitmq/rabbitmq.service';
// import { KafkaService } from '@libs/kafka/kafka.service';
// import { TOPICS } from '@libs/kafka/kafka.constants';
import { EmailDto } from './email.schema';

@Injectable()
export class EmailService {
  private message = 'Initial server message';

  constructor(
    private readonly rabbitmqService: RabbitmqService,
    // private readonly kafkaService?: KafkaService,
  ) {}

  getEmail() {
    return { message: this.message };
  }

  async createEmail(payload: EmailDto) {
    this.message = payload.text || 'New email created';

    await this.rabbitmqService.publishEmailJob({
      event: 'email.send',
      email: payload.email,
      text: payload.text,
      subject: 'Your message has been received',
    });

    /*
    // also produce a lightweight event to Kafka for stream processing (metrics)
    try {
      if (this.kafkaService) {
        await this.kafkaService.produce(TOPICS.MESSAGE_CREATED, {
          email: payload.email,
          text: payload.text,
        });
      }
    } catch (err) {
      // non-fatal: log to console
      // eslint-disable-next-line no-console
      console.warn('Kafka produce failed', err);
    }
    */

    return {
      message: this.message,
      published: true,
      emailQueued: true,
    };
  }

  updateEmail(text: string) {
    this.message = text || 'Message updated';
    return { message: this.message };
  }
}
