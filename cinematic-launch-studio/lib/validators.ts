import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const productSchema = z.object({
  product_name: z.string().min(2),
  description: z.string().min(10),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0),
  images: z.array(z.string().url()).or(z.string()).transform((value) => {
    if (Array.isArray(value)) {
      return value;
    }

    return value
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);
  }),
  category: z.string().min(2),
  featured: z.coerce.boolean().optional().default(false),
  visible: z.coerce.boolean().optional().default(true),
  model3dUrl: z.string().url().optional().or(z.literal(""))
});

export type ProductInput = z.infer<typeof productSchema>;
