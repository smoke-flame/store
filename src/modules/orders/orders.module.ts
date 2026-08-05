import { Module } from "@nestjs/common";
import { PrismaModule } from "@modules/prisma/prisma.module";
import { ProductsModule } from "@modules/products/products.module";
import { OrdersController } from "./orders.controller";
import { OrdersService } from "./orders.service";

@Module({
  imports: [PrismaModule, ProductsModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
