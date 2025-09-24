import { z } from 'zod';

const createPlantationSchema = z.object({
  body: z.object({
    areaInSquareMt: z.number().min(0.1, 'Área deve ser maior que 0'),
    plantedQuantity: z.number().min(0.1, 'Quantidade plantada deve ser maior que 0'),
    plantedDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de plantio inválida',
    }),
    siteId: z.string().min(1, 'ID do local é obrigatório'),
    cropTypeId: z.string().min(1, 'ID do tipo de cultura é obrigatório'),
  })
});

const updatePlantationSchema = z.object({
  body: z.object({
    areaInSquareMt: z.number().min(0.1, 'Área deve ser maior que 0').optional(),
    plantedQuantity: z.number().min(0.1, 'Quantidade plantada deve ser maior que 0').optional(),
    plantedDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de plantio inválida',
    }).optional(),
    status: z.enum(['GROWING', 'FINISHED']).optional(),
    siteId: z.string().optional(),
    cropTypeId: z.string().optional(),
  })
});

export const plantationValidations = {
  create: createPlantationSchema,
  update: updatePlantationSchema,
};
