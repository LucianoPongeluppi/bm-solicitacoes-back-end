import { z } from 'zod';

export const createHarvestSchema = z.object({
  body: z.object({
    quantityInKg: z.number().min(0, 'Quantidade deve ser maior ou igual a 0'),
    harvestDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de colheita inválida',
    }),
    plantationId: z.string(),
  })
});
