import { z } from 'zod';

const createSiteSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    areaInSquareMt: z.number().min(0, 'Área deve ser um número positivo'),
    latitude: z.number(),
    longitude: z.number(),
    workers: z.number().min(0, 'Quantidade de trabalhadores deve ser um número positivo')
  })
});

const updateSiteSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    areaInSquareMt: z.number().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    workers: z.number().optional()
  })
});

export const siteValidations = {
  create: createSiteSchema,
  update: updateSiteSchema,
};
