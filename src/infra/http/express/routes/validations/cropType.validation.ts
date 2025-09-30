import { z } from 'zod';

const createCropTypeSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    description: z.string().optional(),
  })
});

const updateCropTypeSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    isActive: z.boolean().optional(),
  })
});

const findAllCropTypesSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    orderBy: z.enum(['name', 'createdAt']).optional(),
    order: z.enum(['asc', 'desc']).optional(),
    page: z.string().transform((val) => parseInt(val, 10)).refine((val) => val > 0, {
      message: 'Página deve ser um número positivo'
    }).optional(),
    limit: z.string().transform((val) => parseInt(val, 10)).refine((val) => val > 0 && val <= 100, {
      message: 'Limite deve ser um número entre 1 e 100'
    }).optional(),
  })
});

export const cropTypeValidations = {
  create: createCropTypeSchema,
  update: updateCropTypeSchema,
  findAll: findAllCropTypesSchema,
};
