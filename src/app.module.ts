import { Module } from "@nestjs/common";
import { EmailModule } from "@modules/email/email.module";
import { ProductsModule } from "@modules/products/products.module";
import { OrdersModule } from "@modules/orders/orders.module";
import { UserModule } from "@modules/user/user.module";
import { KafkaModule } from "@modules/kafka/kafka.module";
import { RabbitmqModule } from "@modules/rabbitmq/rabbitmq.module";

@Module({
  imports: [
    RabbitmqModule,
    KafkaModule,
    UserModule,
    ProductsModule,
    OrdersModule,
    EmailModule,
  ],
})
export class AppModule {}
