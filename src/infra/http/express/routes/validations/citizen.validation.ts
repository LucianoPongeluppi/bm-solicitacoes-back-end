import { z } from 'zod';

export const createCitizenSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string(),
    cpf: z.string(),
    phone: z.string(),
    address: z.object({
      zipCode: z.string(),
      state: z.string(),
      city: z.string(),
      district: z.string(),
      street: z.string(),
      number: z.number().optional().nullable(),
      complement: z.string().nullable().optional(),
    })
  })
});

export const updateCitizenSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    phone: z.string().optional(),
    address: z.object({
      zipCode: z.string(),
      state: z.string(),
      city: z.string(),
      district: z.string(),
      street: z.string(),
      number: z.number().optional().nullable(),
      complement: z.string().nullable().optional(),
    }).optional()
  })
});
