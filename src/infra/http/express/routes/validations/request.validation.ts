import { z } from 'zod';

const createRequestSchema = z.object({
  body: z.object({
    siteId: z.string(),
    status: z.string().optional(),
    date: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data inválida',
    }),
    description: z.string(),
    categoryId: z.string(),
    images: z.array(z.object({ url: z.string() })).optional(),
  })
});

const updateRequestSchema = z.object({
  body: z.object({
    status: z.string().optional(),
    date: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data inválida',
    }).optional(),
    description: z.string().optional(),
    categoryId: z.string().optional(),
    images: z.array(z.object({ url: z.string() })).optional(),
  })
});

const findAllRequestSchema = z.object({
  query: z.object({
    siteId: z.string().optional(),
    citizenId: z.string().optional(),
    status: z.enum(['OPEN', 'FINISHED', 'CANCELED']).optional(),
    categoryId: z.string().optional(),
    startDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data inicial inválida',
    }).optional(),
    endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data final inválida',
    }).optional(),
  })
});

export const requestValidations = {
  create: createRequestSchema,
  update: updateRequestSchema,
  findAll: findAllRequestSchema,
};
