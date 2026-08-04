import { z } from 'zod';

export const EmailSchema = z.object({
  text: z.string().min(1, 'text is required'),
  userId: z.string().min(1, 'userId is required'),
  userName: z.string().min(1, 'userName is required'),
  email: z.string().email('email must be valid'),
});

export type EmailDto = z.infer<typeof EmailSchema>;
