import { Module, Global } from "@nestjs/common";
import { ClientsModule } from "@nestjs/microservices";
import { createKafkaOptions, KAFKA_CLIENT } from "./kafka.constants";

@Global()
@Module({
  imports: [
    ClientsModule.register([
      {
        name: KAFKA_CLIENT,
        ...createKafkaOptions(),
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class KafkaModule { }
