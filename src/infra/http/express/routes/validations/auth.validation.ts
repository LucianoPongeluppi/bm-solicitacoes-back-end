import { z } from 'zod';

const authenticationSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string(),
  })
});

const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string(),
  })
});

const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.email('Email deve ser válido'),
  })
});

const resetPasswordSchema = z.object({
  body: z.object({
    code: z.string().regex(/^\d{6}$/, 'Código deve ter exatamente 6 dígitos'),
    email: z.email('Email deve ser válido'),
    newPassword: z.string().min(8, 'Nova senha deve ter pelo menos 8 caracteres'),
  })
});

export const authValidations = {
  authentication: authenticationSchema,
  refreshToken: refreshTokenSchema,
  forgotPassword: forgotPasswordSchema,
  resetPassword: resetPasswordSchema,
};
