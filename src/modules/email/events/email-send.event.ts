import { RABBITMQ_EMAIL_QUEUE } from "@modules/rabbitmq/rabbitmq.constants";
import { RabbitmqEvent } from "@modules/rabbitmq/rabbitmq.publisher";
import { EmailPayload } from "../email";

export class EmailSendEvent implements RabbitmqEvent<EmailPayload> {
  static readonly queue = RABBITMQ_EMAIL_QUEUE;
  readonly queue = EmailSendEvent.queue;

  constructor(readonly payload: EmailPayload) {}

  static fromPayload(payload: EmailPayload): EmailSendEvent {
    return new EmailSendEvent(payload);
  }
}
