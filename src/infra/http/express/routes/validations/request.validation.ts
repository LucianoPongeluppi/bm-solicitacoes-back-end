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

export const requestValidations = {
  create: createRequestSchema,
  update: updateRequestSchema,
};
