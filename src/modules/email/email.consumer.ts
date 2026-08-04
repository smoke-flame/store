import { Injectable } from '@nestjs/common';
import { RabbitmqService } from '@modules/rabbitmq/rabbitmq.service';
import { RABBITMQ_EMAIL_QUEUE } from '@modules/rabbitmq/rabbitmq.constants';
import { EmailMessage } from '@modules/mailer/mailer.interface';
import { BaseConsumer } from '@modules/rabbitmq/consumer/base.consumer';
import { EmailHandler } from './email.handler';

@Injectable()
export class EmailConsumer extends BaseConsumer<EmailMessage> {
  constructor(
    rabbitmqService: RabbitmqService,
    handler: EmailHandler,
  ) {
    super(rabbitmqService, handler, RABBITMQ_EMAIL_QUEUE, EmailMessage);
  }
}



