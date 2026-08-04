import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { EmailController } from './email.controller';
import { EmailService } from './email.service';
import { LoggerMiddleware } from '@common/middlewares/logger.middleware';
import { RoleGuard } from '@common/guards/role.guard';
import { RabbitmqModule } from '@modules/rabbitmq/rabbitmq.module';
import { MailerModule } from '@modules/mailer/mailer.module';
import { EmailConsumer } from './email.consumer';
import { EmailHandler } from './email.handler';

@Module({
  imports: [RabbitmqModule, MailerModule],
  controllers: [EmailController],
  providers: [EmailService, RoleGuard, EmailHandler, EmailConsumer],
})
export class EmailModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'api/email', method: RequestMethod.ALL });
  }
}
