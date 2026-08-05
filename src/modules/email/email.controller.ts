import { Controller, Logger } from "@nestjs/common";
import { ContextIdFactory, ModuleRef } from "@nestjs/core";
import {
  Ctx,
  EventPattern,
  Payload,
  RmqContext,
  Transport,
} from "@nestjs/microservices";
import { EmailHandler } from "./email.handler";
import { EmailMessage } from "./email";
import { EmailSendEvent } from "./events/email-send.event";
import { OrderCreatedEvent } from "@modules/orders/events/order-created.event";

@Controller()
export class EmailController {
  private readonly logger = new Logger(EmailController.name);

  constructor(private readonly moduleRef: ModuleRef) { }

  @EventPattern(EmailSendEvent.queue, Transport.RMQ)
  async handleEmailSend(
    @Payload() payload: EmailSendEvent["payload"],
    @Ctx() context: RmqContext,
  ): Promise<void> {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();

    try {
      const contextId = ContextIdFactory.create();
      const handler = await this.moduleRef.resolve(EmailHandler, contextId, {
        strict: false,
      });

      const event = EmailSendEvent.fromPayload(payload);
      this.logger.log("Processing email event for: " + event.payload.email);
      await handler.execute(new EmailMessage(event.payload));
      channel.ack(originalMessage);
    } catch (error) {
      this.logger.error("Failed to process email event", error as Error);
      channel.nack(originalMessage, false, false);
    }
  }

  @EventPattern(OrderCreatedEvent.queue, Transport.RMQ)
  async handleOrderCreated(
    @Payload() payload: OrderCreatedEvent["payload"],
    @Ctx() context: RmqContext,
  ): Promise<void> {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();

    try {
      const event = OrderCreatedEvent.fromPayload(payload);
      const handler = await this.moduleRef.resolve(
        EmailHandler,
        ContextIdFactory.create(),
        { strict: false },
      );
      await handler.execute(
        new EmailMessage({
          email: event.payload.customer.email,
          subject: "Your order has been received",
          text: `Your order total is $${event.payload.total.toFixed(2)}.`,
        }),
      );
      channel.ack(originalMessage);
    } catch (error) {
      this.logger.error("Failed to send order confirmation", error as Error);
      channel.nack(originalMessage, false, false);
    }
  }
}
