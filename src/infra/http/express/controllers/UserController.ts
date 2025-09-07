import { Request, Response } from 'express';
import { CreateUser } from '@/application/use-cases/user/CreateUser';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';

export class UserController {
  static async create(req: Request, res: Response) {
    try {
      const repo = new UserPrismaRepository();
      const hasher = new BcryptPasswordHasher();
      const useCase = new CreateUser(repo, hasher);

      const user = await useCase.execute({
        email: req.body.email,
        password: req.body.password,
      });

      return res.status(201).json({
        id: user.id,
        email: user.email.getValue(),
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      });
    } catch (e) {
      return res.status(400).json({ error: (e as Error).message });
    }
  }
}