import { z } from 'zod';

const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    color: z.string().min(1, 'Cor é obrigatória'),
  })
});

const updateCategorySchema = z.object({
  body: z.object({
    name: z.string().optional(),
    color: z.string().optional(),
    isActive: z.boolean().optional(),
  })
});

export const categoryValidations = {
  create: createCategorySchema,
  update: updateCategorySchema,
};
