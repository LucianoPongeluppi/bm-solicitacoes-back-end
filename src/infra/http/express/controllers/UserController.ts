import { Request, Response } from "express";

import { CreateUser } from "@/application/use-cases/user/CreateUser";

import { UserPrismaRepository } from "@/infra/prisma/UserPrismaRepository";

export class UserController {
  static async create(req: Request, res: Response) {
    const repo = new UserPrismaRepository();
    const useCase = new CreateUser(repo);

    const user = await useCase.execute({
      email: req.body.email,
      password: req.body.password,
    });

    return res.status(201).json(user);
  }
}
