import { PrismaClient } from "@prisma/client";
import { Citizen } from "@/domain/entities/Citizen";
import { Address } from "@/domain/entities/Address";
import { Cpf } from "@/domain/value-objects/Cpf";
import { Phone } from "@/domain/value-objects/Phone";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";
import { prisma } from "@/config/prisma";

export class CitizenPrismaRepository implements ICitizenRepository {
  async create(citizen: Citizen): Promise<Citizen> {
    const created = await prisma.citizen.create({
      data: {
        name: citizen.name,
        cpf: citizen.cpf.getValue(),
        phone: citizen.phone.getValue(),
        userId: citizen.userId,
        address: {
          create: {
            zipCode: citizen.address.zipCode,
            state: citizen.address.state,
            city: citizen.address.city,
            district: citizen.address.district,
            street: citizen.address.street,
            number: citizen.address.number,
            complement: citizen.address.complement,
          },
        },
      },
      include: { address: true },
    });

    return new Citizen({
      name: created.name,
      cpf: new Cpf(created.cpf),
      phone: new Phone(created.phone),
      address: new Address(created.address!),
      userId: created.userId,
    });
  }
}
