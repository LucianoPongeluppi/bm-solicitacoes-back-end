import { z } from 'zod';

const createCropTypeSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    description: z.string().optional(),
    colorHexadecimal: z.string().min(1, 'Cor é obrigatória'),
  })
});

const updateCropTypeSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    colorHexadecimal: z.string().optional(),
    isActive: z.boolean().optional(),
  })
});

export const cropTypeValidations = {
  create: createCropTypeSchema,
  update: updateCropTypeSchema,
};
