import { Module } from '@nestjs/common';
import { EmailModule } from '@modules/email/email.module';
import { ProductModule } from '@modules/product/product.module';
// import { KafkaModule } from './libs/kafka/kafka.module';

@Module({
  imports: [/* KafkaModule, */ EmailModule, ProductModule],
})
export class AppModule {}
