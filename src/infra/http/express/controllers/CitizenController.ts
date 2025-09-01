import { Request, Response } from "express";

import { CreateCitizen } from "@/application/use-cases/citizen/CreateCitizen";

import { UserPrismaRepository } from "@/infra/prisma/UserPrismaRepository";
import { CitizenPrismaRepository } from "@/infra/prisma/CitizenPrismaRepository";

export class CitizenController {
  static async create(req: Request, res: Response) {
    try {
      const userRepo = new UserPrismaRepository();
      const citizenRepo = new CitizenPrismaRepository();
      const useCase = new CreateCitizen(userRepo, citizenRepo);

      const citizen = await useCase.execute({
        email: req.body.email,
        password: req.body.password,
        name: req.body.name,
        cpf: req.body.cpf,
        phone: req.body.phone,
      });

      return res.status(201).json(citizen);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  }
}
