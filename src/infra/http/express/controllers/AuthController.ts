import { Request, Response } from 'express';
import { LoginUser } from '@/application/use-cases/user/LoginUser';
import { RefreshToken } from '@/application/use-cases/user/RefreshToken';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { RefreshTokenPrismaRepository } from '@/infra/prisma/RefreshTokenPrismaRepository';
import { RefreshTokenService } from '@/application/services/RefreshTokenService';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';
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
}
