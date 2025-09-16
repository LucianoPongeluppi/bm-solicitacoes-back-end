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

export const authValidations = {
  authentication: authenticationSchema,
  refreshToken: refreshTokenSchema,
};
