import { Request, Response } from 'express';
import { CreateUser } from '@/application/use-cases/user/CreateUser';
import { GetUserWithCitizen } from '@/application/use-cases/user/GetUserWithCitizen';
import { SoftDeleteUser } from '@/application/use-cases/user/SoftDeleteUser';
import { RestoreUser } from '@/application/use-cases/user/RestoreUser';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { CitizenPrismaRepository } from '@/infra/prisma/CitizenPrismaRepository';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';
import { ChangePassword } from '@/application/use-cases/user/ChangePassword';

interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    userType: string;
  };
}

export class UserController {
  static async create(req: Request, res: Response) {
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
      userType: user.userType,
    });
  }

  static async getMe(req: AuthenticatedRequest, res: Response) {
    const user = req.user;

    if (!user || !user.userId) {
      return res.status(401).json({ error: 'Usuário não autenticado' });
    }

    const userRepo = new UserPrismaRepository();
    const citizenRepo = new CitizenPrismaRepository();
    const useCase = new GetUserWithCitizen(userRepo, citizenRepo);

    const result = await useCase.execute(user.userId);

    return res.json({
      user: {
        id: result.user.id,
        email: result.user.email.getValue(),
        userType: result.user.userType,
      },
      citizen: result.citizen ? {
        id: result.citizen.id,
        name: result.citizen.name,
        cpf: result.citizen.cpf.getValue(),
        phone: result.citizen.phone.getValue(),
        address: {
          id: result.citizen.address.id,
          zipCode: result.citizen.address.zipCode,
          street: result.citizen.address.street,
          number: result.citizen.address.number,
          complement: result.citizen.address.complement,
          district: result.citizen.address.district,
          city: result.citizen.address.city,
          state: result.citizen.address.state,
        }
      } : null
    });
  }

  static async changePassword(req: AuthenticatedRequest, res: Response) {
    const user = req.user;
    const { currentPassword, newPassword } = req.body;

    if (!user || !user.userId) {
      return res.status(401).json({ error: 'Usuário não autenticado' });
    }

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Senha atual e nova senha são obrigatórias' });
    }

    const repo = new UserPrismaRepository();
    const hasher = new BcryptPasswordHasher();
    const useCase = new ChangePassword(repo, hasher);

    try {
      const updatedUser = await useCase.execute(user.userId, {
        currentPassword,
        newPassword
      });

      return res.status(200).json({
        message: 'Senha alterada com sucesso',
        user: {
          id: updatedUser.id,
          email: updatedUser.email.getValue(),
          userType: updatedUser.userType,
        }
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erro interno do servidor';
      const statusCode = error instanceof Error && 'statusCode' in error
        ? (error as { statusCode: number }).statusCode
        : 500;

      return res.status(statusCode).json({
        error: errorMessage
      });
    }
  }

  static async softDelete(req: Request, res: Response) {
    const { id } = req.params;

    const repo = new UserPrismaRepository();
    const useCase = new SoftDeleteUser(repo);

    await useCase.execute(id);

    return res.status(200).json({ message: 'Usuário removido com sucesso' });
  }

  static async restore(req: Request, res: Response) {
    const { id } = req.params;

    const repo = new UserPrismaRepository();
    const useCase = new RestoreUser(repo);

    await useCase.execute(id);

    return res.status(200).json({ message: 'Usuário restaurado com sucesso' });
  }
}
