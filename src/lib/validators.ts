import { z } from "zod";

export const createPasswordSchema = z.object({
  password: z.string().min(1),
});

export type CreatePasswordInput = z.infer<typeof createPasswordSchema>;
