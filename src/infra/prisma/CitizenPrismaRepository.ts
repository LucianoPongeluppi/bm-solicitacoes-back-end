import { PrismaClient } from "@prisma/client";
import { Citizen } from "@/domain/entities/Citizen";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";
import { Cpf } from "@/domain/value-objects/Cpf";
import { Phone } from "@/domain/value-objects/Phone";

const prisma = new PrismaClient();

export class CitizenPrismaRepository implements ICitizenRepository {
  async create(citizen: Citizen): Promise<Citizen> {
    const created = await prisma.citizen.create({
      data: {
        id: citizen.id,
        name: citizen.name,
        cpf: citizen.cpf.getValue(),
        phone: citizen.phone.getValue(),
        userId: citizen.userId,
      },
    });
    return new Citizen(created.id, created.name, new Cpf(created.cpf), new Phone(created.phone), created.userId);
  }
}