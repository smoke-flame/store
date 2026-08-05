import { PrismaClient } from "@prisma/client";
import { seedProducts } from "./seeds/products.seed";

const prisma = new PrismaClient();

async function main() {
  await seedProducts(prisma);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
