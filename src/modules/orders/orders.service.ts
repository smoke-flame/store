import { Injectable, Logger } from "@nestjs/common";
import { CheckoutDto } from "./order.schema";
import { PrismaService } from "@modules/prisma/prisma.service";
import { Order } from "./order";
import { User } from "@modules/user/user";
import { Product, ProductAttributes } from "@modules/products/product";
import { ProductsService } from "@modules/products/products.service";

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly productsService: ProductsService,
  ) { }

  async checkout(checkout: CheckoutDto) {
    const ids = checkout.items.map((i) => i.productId);
    const rawProducts = await this.prisma.product.findMany({
      where: { id: { in: ids } },
    });

    if (ids.length !== rawProducts.length) {
      const foundIds = new Set(rawProducts.map((p) => p.id));
      const missing = ids.filter((id) => !foundIds.has(id));
      throw new Error(`Products not found: ${missing.join(", ")}`);
    }

    const products = rawProducts.map((p) =>
      Product.fromPersistence(p as ProductAttributes),
    );
    const itemsMap = new Map<number, CheckoutDto["items"][0]>(
      checkout.items.map((i) => [i.productId, i]),
    );

    products.forEach((p) => {
      const item = itemsMap.get(p.id);
      if ((p.quantity ?? 0) < item!.quantity) {
        throw new Error(`Insufficient quantity for product ${p.id}`);
      }

      p.quantity = item!.quantity;
    });

    await this.productsService.reserveStock(checkout.items);

    return new Order(
      products,
      new User({
        firstName: checkout.buyer.firstName,
        lastName: checkout.buyer.lastName,
        email: checkout.buyer.email,
      }),
    );
  }
}
