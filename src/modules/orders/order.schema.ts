import { z } from "zod";

export const CheckoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
  buyer: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
  }),
});

export type CheckoutDto = z.infer<typeof CheckoutSchema>;

export const CheckoutResponseSchema = z.object({
  total: z.number().nonnegative(),
  message: z.string(),
});

export type CheckoutResponse = z.infer<typeof CheckoutResponseSchema>;
