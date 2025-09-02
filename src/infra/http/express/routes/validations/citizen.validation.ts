import { z } from 'zod';

export const createCitizenSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string(),
    name: z.string(),
    cpf: z.string(),
    phone: z.string(),
  })
});