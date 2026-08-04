import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '@libs/prisma/prisma.service';
import { CheckoutDto, ProductDto } from './product.schema';

const INITIAL_PRODUCTS: Omit<ProductDto, 'id'>[] = [
  {
    name: 'Wireless Headphones',
    description: 'Noise-cancelling sound with all-day comfort.',
    price: 129.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?headphones',
  },
  {
    name: 'Smart Speaker',
    description: 'Voice-controlled speaker with rich bass.',
    price: 89.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?speaker',
  },
  {
    name: 'Fitness Tracker',
    description: 'Track your activity, sleep, and heart rate.',
    price: 59.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?fitness',
  },
  {
    name: 'Portable Charger',
    description: 'High capacity power bank for all devices.',
    price: 34.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?charger',
  },
  {
    name: 'Espresso Maker',
    description: 'Compact machine for rich espresso at home.',
    price: 199.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?espresso',
  },
  {
    name: 'Travel Backpack',
    description: 'Durable carry pack with laptop compartment.',
    price: 74.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?backpack',
  },
  {
    name: 'Gaming Mouse',
    description: 'Responsive sensor with customizable buttons.',
    price: 49.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?gaming-mouse',
  },
  {
    name: 'Indoor Plant Set',
    description: 'Set of green plants to brighten your room.',
    price: 39.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?plants',
  },
  {
    name: 'Desk Lamp',
    description: 'LED lamp with adjustable warmth and brightness.',
    price: 27.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?lamp',
  },
  {
    name: 'Water Bottle',
    description: 'Insulated bottle keeps drinks cold or hot.',
    price: 24.99,
    imageUrl: 'https://source.unsplash.com/featured/300x200?water-bottle',
  },
];

@Injectable()
export class ProductService implements OnModuleInit {
  private readonly logger = new Logger(ProductService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    await this.seedProducts();
  }

  async getProducts(): Promise<ProductDto[]> {
    return this.prisma.product.findMany({ orderBy: { id: 'asc' } });
  }

  async buyProducts(checkout: CheckoutDto) {
    const ids = checkout.items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: ids } },
    });

    const items = checkout.items.map((item) => {
      const product = products.find((product) => product.id === item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }
      return {
        product,
        quantity: item.quantity,
        subtotal: Number((product.price * item.quantity).toFixed(2)),
      };
    });

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    return {
      success: true,
      total: Number(total.toFixed(2)),
      items,
      message: 'Order received. Thank you for your purchase.',
    };
  }

  private async seedProducts() {
    const count = await this.prisma.product.count();
    if (count > 0) {
      return;
    }

    await this.prisma.product.createMany({
      data: INITIAL_PRODUCTS,
      skipDuplicates: true,
    });
    this.logger.log('Seeded initial product catalog');
  }
}
