import { Injectable, Scope } from "@nestjs/common";
import { Email } from "@modules/mailer/mailer.interface";
import { MailerService } from "@modules/mailer/mailer.service";
import { EmailMessage } from "./email";

@Injectable({ scope: Scope.TRANSIENT })
export class EmailHandler {
  constructor(private readonly mailerService: MailerService) {}

  async execute(message: EmailMessage) {
    return this.mailerService.sendMessage(new Email(message));
  }
}
