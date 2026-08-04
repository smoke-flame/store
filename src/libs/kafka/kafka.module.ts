import { Module, Global } from '@nestjs/common';
// import { KafkaService } from './kafka.service';

@Global()
@Module({
  // Kafka is temporarily disabled.
  // providers: [KafkaService],
  // exports: [KafkaService],
})
export class KafkaModule {}
