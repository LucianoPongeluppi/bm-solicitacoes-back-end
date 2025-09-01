import { PrismaClient } from "@prisma/client";
import { Citizen } from "@/domain/entities/Citizen";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";

const prisma = new PrismaClient();

export class CitizenPrismaRepository implements ICitizenRepository {
  async create(citizen: Citizen): Promise<Citizen> {
    const created = await prisma.citizen.create({
      data: {
        id: citizen.id,
        name: citizen.name,
        cpf: citizen.cpf,
        phone: citizen.phone,
        userId: citizen.userId,
      },
    });
    return new Citizen(created.id, created.name, created.cpf, created.phone, created.userId);
  }
}