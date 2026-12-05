import { z } from 'zod';

export const RecipeSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(5).max(500),
  ingredients: z.string().trim().min(2).max(3000),
  instructions: z.string().trim().min(5).max(5000),
  category: z.string().trim().min(1).max(100),
});

export const CategorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500),
});

export type RecipeInput = z.infer<typeof RecipeSchema>;
export type CategoryInput = z.infer<typeof CategorySchema>;

export type Recipe = RecipeInput & {
  _id: string;
  authorEmail: string;
  createdAt: string;
};

export type Category = CategoryInput & {
  _id: string;
  authorEmail: string;
  createdAt: string;
};
