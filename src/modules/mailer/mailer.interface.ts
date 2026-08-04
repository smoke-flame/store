import { EmailPayload } from '@modules/rabbitmq/rabbitmq.types';
import type { IEmail } from './mailer.types';

export type TEmailParams = {
  email: string;
  text: string;
  subject: string;
};

export class Email implements IEmail {
  address: string;
  subject: string;
  text: string;

  constructor(params: TEmailParams) {
    this.address = params.email;
    this.subject = params.subject;
    this.text = params.text;
  }
}

export class EmailMessage {
  event: string;
  email: string;
  text: string;
  subject: string;

  constructor(payload: EmailPayload) {
    this.event = payload.event;
    this.email = payload.email;
    this.text = payload.text;
    this.subject = payload.subject;
  }

  static fromMessage(payload: Buffer<ArrayBufferLike>): EmailMessage {
    return new EmailMessage(JSON.parse(payload.toString()) as EmailPayload);
  }
}
