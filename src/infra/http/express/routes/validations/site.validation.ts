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

const rangeSchema = z.object({
  min: z.coerce.number().min(0).optional(),
  max: z.coerce.number().min(0).optional(),
});

const findAllSitesSchema = z.object({
  query: z.object({
    userId: z.string().optional(),
    workers: z.union([z.coerce.number().min(0), rangeSchema]).optional(),
    areaInSquareMt: z.union([z.coerce.number().min(0), rangeSchema]).optional(),
    cropTypeIds: z.array(z.string()).optional(),
    requestTypeIds: z.array(z.string()).optional(),
    startDate: z.string().refine((date) => !date || !isNaN(Date.parse(date)), { message: 'Data de início inválida' }).optional(),
    endDate: z.string().refine((date) => !date || !isNaN(Date.parse(date)), { message: 'Data de término inválida' }).optional()
  })
});

export const siteValidations = {
  create: createSiteSchema,
  update: updateSiteSchema,
  findAll: findAllSitesSchema
};
