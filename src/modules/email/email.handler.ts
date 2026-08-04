import { Injectable } from '@nestjs/common';
import { IHandler } from '@modules/rabbitmq/consumer/handler.interface';
import { EmailMessage, Email } from '@modules/mailer/mailer.interface';
import { MailerService } from '@modules/mailer/mailer.service';

@Injectable()
export class EmailHandler implements IHandler<EmailMessage> {
  constructor(private readonly mailerService: MailerService) {}

  async execute(message: EmailMessage) {
    return this.mailerService.sendMessage(new Email(message));
  }
}
