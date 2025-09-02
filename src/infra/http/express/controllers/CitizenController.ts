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

      const citizen = await useCase.execute(req.body);

      return res.status(201).json({
        id: citizen.id,
        name: citizen.name,
        cpf: citizen.cpf.getValue(),
        phone: citizen.phone.getValue(),
        userId: citizen.userId,
        address: {
          zipCode: citizen.address.zipCode,
          street: citizen.address.street,
          number: citizen.address.number,
          district: citizen.address.district,
          city: citizen.address.city,
          state: citizen.address.state,
        },
      });
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  }
}
