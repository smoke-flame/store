import { Module } from '@nestjs/common';
import { RabbitmqService } from './rabbitmq.service';
import { rabbitmqProviders } from './rabbitmq.provider';

@Module({
  providers: [RabbitmqService, ...rabbitmqProviders],
  exports: [RabbitmqService],
})
export class RabbitmqModule {}
