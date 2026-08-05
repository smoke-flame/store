import { Prisma, PrismaClient } from "@prisma/client";

const products: Prisma.ProductCreateInput[] = [
  {
    name: "Wireless Headphones",
    description: "Noise-cancelling sound with all-day comfort.",
    price: 129.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Wireless+Headphones",
    quantity: 100,
  },
  {
    name: "Smart Speaker",
    description: "Voice-controlled speaker with rich bass.",
    price: 89.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Smart+Speaker",
    quantity: 100,
  },
  {
    name: "Fitness Tracker",
    description: "Track your activity, sleep, and heart rate.",
    price: 59.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Fitness+Tracker",
    quantity: 100,
  },
  {
    name: "Portable Charger",
    description: "High capacity power bank for all devices.",
    price: 34.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Portable+Charger",
    quantity: 100,
  },
  {
    name: "Espresso Maker",
    description: "Compact machine for rich espresso at home.",
    price: 199.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Espresso+Maker",
    quantity: 100,
  },
  {
    name: "Travel Backpack",
    description: "Durable carry pack with laptop compartment.",
    price: 74.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Travel+Backpack",
    quantity: 100,
  },
  {
    name: "Gaming Mouse",
    description: "Responsive sensor with customizable buttons.",
    price: 49.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Gaming+Mouse",
    quantity: 100,
  },
  {
    name: "Indoor Plant Set",
    description: "Set of green plants to brighten your room.",
    price: 39.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Indoor+Plant+Set",
    quantity: 100,
  },
  {
    name: "Desk Lamp",
    description: "LED lamp with adjustable warmth and brightness.",
    price: 27.99,
    imageUrl: "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Desk+Lamp",
    quantity: 100,
  },
  {
    name: "Water Bottle",
    description: "Insulated bottle keeps drinks cold or hot.",
    price: 24.99,
    imageUrl:
      "https://dummyimage.com/300x200/2563eb/ffffff.png&text=Water+Bottle",
    quantity: 100,
  },
];

export async function seedProducts(prisma: PrismaClient): Promise<void> {
  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: {
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: product.quantity,
      },
      create: product,
    });
  }

  console.log(`Seeded ${products.length} products`);
}
