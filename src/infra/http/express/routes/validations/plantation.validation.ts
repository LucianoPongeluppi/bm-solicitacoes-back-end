import { z } from 'zod';

const createPlantationSchema = z.object({
  body: z.object({
    areaInKm: z.number().min(0.1, 'Área deve ser maior que 0'),
    plantedQuantityInKg: z.number().min(0.1, 'Quantidade plantada deve ser maior que 0'),
    plantedDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de plantio inválida',
    }),
    siteId: z.string().min(1, 'ID do local é obrigatório'),
    cropTypeId: z.string().min(1, 'ID do tipo de cultura é obrigatório'),
  })
});

const updatePlantationSchema = z.object({
  body: z.object({
    areaInKm: z.number().min(0.1, 'Área deve ser maior que 0').optional(),
    plantedQuantityInKg: z.number().min(0.1, 'Quantidade plantada deve ser maior que 0').optional(),
    plantedDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de plantio inválida',
    }).optional(),
    harvestedQuantityInKg: z.number().min(0, 'Quantidade colhida deve ser maior ou igual a 0').optional(),
    harvestedDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
      message: 'Data de colheita inválida',
    }).optional(),
    isActive: z.boolean().optional(),
    siteId: z.string().min(1, 'ID do local é obrigatório').optional(),
    cropTypeId: z.string().min(1, 'ID do tipo de cultura é obrigatório').optional(),
  })
});

export const plantationValidations = {
  create: createPlantationSchema,
  update: updatePlantationSchema,
};
