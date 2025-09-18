import { z } from 'zod';

export const upsertTermSchema = z.object({
  body: z.object({
    id: z.string().optional(),
    content: z.string().min(1, 'Conteúdo é obrigatório'),
    type: z.string().min(1, 'Tipo é obrigatório'),
  })
});
