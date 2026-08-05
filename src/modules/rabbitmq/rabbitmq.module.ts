import { Global, Module } from "@nestjs/common";
import { ClientsModule } from "@nestjs/microservices";
import {
  createRmqOptions,
  RABBITMQ_EMAIL_CLIENT,
  RABBITMQ_EMAIL_QUEUE,
  RABBITMQ_ORDER_CREATED_CLIENT,
  RABBITMQ_ORDER_CREATED_QUEUE,
} from "./rabbitmq.constants";
import { RabbitmqPublisher } from "./rabbitmq.publisher";

@Global()
@Module({
  imports: [
    ClientsModule.register([
      {
        name: RABBITMQ_EMAIL_CLIENT,
        ...createRmqOptions(RABBITMQ_EMAIL_QUEUE),
      },
      {
        name: RABBITMQ_ORDER_CREATED_CLIENT,
        ...createRmqOptions(RABBITMQ_ORDER_CREATED_QUEUE),
      },
    ]),
  ],
  providers: [RabbitmqPublisher],
  exports: [ClientsModule, RabbitmqPublisher],
})
export class RabbitmqModule {}
