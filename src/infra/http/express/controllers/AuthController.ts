import { Request, Response } from 'express';
import { LoginUser } from '@/application/use-cases/user/LoginUser';
import { RefreshToken } from '@/application/use-cases/user/RefreshToken';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';

export class AuthController {
  static async login(req: Request, res: Response) {
    try {
      const repo = new UserPrismaRepository();
      const hasher = new BcryptPasswordHasher();
      const useCase = new LoginUser(repo, hasher);

      const { token, user } = await useCase.execute({
        email: req.body.email,
        password: req.body.password,
      });

      return res.json({ token, user });
    } catch (err) {
      return res.status(401).json({ error: (err as Error).message });
    }
  }

  static async refreshToken(req: Request, res: Response) {
    try {
      const repo = new UserPrismaRepository();
      const hasher = new BcryptPasswordHasher();
      const useCase = new RefreshToken(repo, hasher);

      const { token, user } = await useCase.execute({
        token: req.body.token,
      });

      return res.json({ token, user });
    } catch (err) {
      return res.status(401).json({ error: (err as Error).message });
    }
  }
}
