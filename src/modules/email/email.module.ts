import { Module } from "@nestjs/common";
import { MailerModule } from "@modules/mailer/mailer.module";
import { EmailController } from "./email.controller";
import { EmailHandler } from "./email.handler";

@Module({
  imports: [MailerModule],
  controllers: [EmailController],
  providers: [EmailHandler],
})
export class EmailModule {}
