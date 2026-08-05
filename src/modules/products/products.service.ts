import { Injectable } from "@nestjs/common";
import { PrismaService } from "@modules/prisma/prisma.service";

export type StockReservationItem = { productId: number; quantity: number };

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({ orderBy: { id: "asc" } });
  }

  async reserveStock(items: StockReservationItem[]): Promise<void> {
    const quantities = new Map<number, number>();
    for (const item of items) {
      quantities.set(
        item.productId,
        (quantities.get(item.productId) ?? 0) + item.quantity,
      );
    }

    await this.prisma.$transaction(async (tx) => {
      for (const [productId, quantity] of quantities) {
        const result = await tx.product.updateMany({
          where: { id: productId, quantity: { gte: quantity } },
          data: { quantity: { decrement: quantity } },
        });
        if (result.count !== 1) {
          throw new Error(
            `Product ${productId} is unavailable in the requested quantity`,
          );
        }
      }
    });
  }
}
