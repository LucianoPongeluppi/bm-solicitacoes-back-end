import { z } from 'zod';

const createSiteSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    area: z.number().min(0, 'Área deve ser um número positivo'),
    workers: z.number().min(0, 'Quantidade de trabalhadores deve ser um número positivo')
  })
});

const updateSiteSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    area: z.number().optional(),
    cropType: z.string().optional(),
    plantedQuantity: z.number().optional(),
    harvestedQuantity: z.number().optional(),
    workers: z.number().optional()
  })
});

export const siteValidations = {
  create: createSiteSchema,
  update: updateSiteSchema,
};
