import { Request, Response } from 'express';
import { LoginUser } from '@/application/use-cases/user/LoginUser';
import { RefreshToken } from '@/application/use-cases/user/RefreshToken';
import { ForgotPasswordUseCase } from '@/application/use-cases/user/ForgotPassword';
import { ResetPasswordUseCase } from '@/application/use-cases/user/ResetPassword';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { RefreshTokenPrismaRepository } from '@/infra/prisma/RefreshTokenPrismaRepository';
import { PasswordResetTokenPrismaRepository } from '@/infra/prisma/PasswordResetTokenPrismaRepository';
import { RefreshTokenService } from '@/application/services/RefreshTokenService';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';
import { BrevoEmailService } from '@/infra/email/BrevoEmailService';
import { prisma } from '@/config/prisma';

export class AuthController {
  static async login(req: Request, res: Response) {
    const userRepo = new UserPrismaRepository();
    const refreshTokenRepo = new RefreshTokenPrismaRepository(prisma);
    const hasher = new BcryptPasswordHasher();
    const refreshTokenService = new RefreshTokenService(refreshTokenRepo);

    const useCase = new LoginUser(userRepo, hasher, refreshTokenService);

    const result = await useCase.execute({
      email: req.body.email,
      password: req.body.password,
    });

    return res.json(result);
  }

  static async refreshToken(req: Request, res: Response) {
    const userRepo = new UserPrismaRepository();
    const refreshTokenRepo = new RefreshTokenPrismaRepository(prisma);
    const refreshTokenService = new RefreshTokenService(refreshTokenRepo);

    const useCase = new RefreshToken(userRepo, refreshTokenService);

    const result = await useCase.execute({
      refreshToken: req.body.refreshToken,
    });

    return res.json(result);
  }

  static async logout(req: Request, res: Response) {
    const refreshTokenRepo = new RefreshTokenPrismaRepository(prisma);
    const refreshTokenService = new RefreshTokenService(refreshTokenRepo);

    const { refreshToken } = req.body;

    if (refreshToken) {
      await refreshTokenService.revokeRefreshToken(refreshToken);
    }

    return res.json({ message: 'Logout realizado com sucesso' });
  }

  static async forgotPassword(req: Request, res: Response) {
    const userRepo = new UserPrismaRepository();
    const passwordResetCodeRepo = new PasswordResetTokenPrismaRepository(prisma);
    const emailService = new BrevoEmailService();

    const useCase = new ForgotPasswordUseCase(userRepo, passwordResetCodeRepo, emailService);

    await useCase.execute({
      email: req.body.email,
    });

    return res.json({
      message: 'Se o email informado estiver cadastrado, você receberá um código para recuperar sua senha.'
    });
  }

  static async resetPassword(req: Request, res: Response) {
    const userRepo = new UserPrismaRepository();
    const passwordResetCodeRepo = new PasswordResetTokenPrismaRepository(prisma);
    const hasher = new BcryptPasswordHasher();

    const useCase = new ResetPasswordUseCase(userRepo, passwordResetCodeRepo, hasher);

    await useCase.execute({
      code: req.body.code,
      email: req.body.email,
      newPassword: req.body.newPassword,
    });

    return res.json({ message: 'Senha alterada com sucesso' });
  }
}
