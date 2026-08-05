import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  imageUrl: z.string().url(),
  quantity: z.number().int().nonnegative(),
});

export type ProductDto = z.infer<typeof ProductSchema>;
export const ProductsResponseSchema = z.array(ProductSchema);
