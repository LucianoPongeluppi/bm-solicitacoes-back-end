import { Request, Response } from 'express';
import { CreateUser } from '@/application/use-cases/user/CreateUser';
import { GetUserWithCitizen } from '@/application/use-cases/user/GetUserWithCitizen';
import { SoftDeleteUser } from '@/application/use-cases/user/SoftDeleteUser';
import { RestoreUser } from '@/application/use-cases/user/RestoreUser';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { CitizenPrismaRepository } from '@/infra/prisma/CitizenPrismaRepository';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';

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

  static async getMe(req: Request, res: Response) {
    const user = (req as any).user;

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

  static async softDelete(req: Request, res: Response) {
    const { id } = req.params;

    const repo = new UserPrismaRepository();
    const useCase = new SoftDeleteUser(repo);

    try {
      await useCase.execute(id);

      return res.status(200).json({ message: 'Usuário removido com sucesso' });
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  static async restore(req: Request, res: Response) {
    const { id } = req.params;

    const repo = new UserPrismaRepository();
    const useCase = new RestoreUser(repo);

    try {
      await useCase.execute(id);

      return res.status(200).json({ message: 'Usuário restaurado com sucesso' });
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }
}
