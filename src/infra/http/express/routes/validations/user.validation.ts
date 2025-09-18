import { z } from 'zod';

const createUserSchema = z.object({
  body: z.object({
    email: z.string(),
    password: z.string(),
  })
});

const changePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, 'Senha atual é obrigatória'),
    newPassword: z.string().min(8),
  })
});

export const userValidations = {
  createUser: createUserSchema,
  changePassword: changePasswordSchema,
};
