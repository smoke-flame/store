import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  imageUrl: z.string().url(),
});

export const CartItemSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

export const CheckoutSchema = z.object({
  items: z.array(CartItemSchema).min(1),
});

export type ProductDto = z.infer<typeof ProductSchema>;
export type CheckoutDto = z.infer<typeof CheckoutSchema>;
