import { PrismaClient } from "@prisma/client";
import { Citizen } from "@/domain/entities/Citizen";
import { Address } from "@/domain/entities/Address";
import { Cpf } from "@/domain/value-objects/Cpf";
import { Phone } from "@/domain/value-objects/Phone";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";

const prisma = new PrismaClient();

export class CitizenPrismaRepository implements ICitizenRepository {
  async create(citizen: Citizen): Promise<Citizen> {
    console.log(JSON.stringify(citizen, null, 2))
    const created = await prisma.citizen.create({
      data: {
        id: citizen.id,
        name: citizen.name,
        cpf: citizen.cpf.getValue(),
        phone: citizen.phone.getValue(),
        userId: citizen.userId,
        address: {
          create: {
            id: citizen.address.id,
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

    return new Citizen(
      created.id,
      created.name,
      new Cpf(created.cpf),
      new Phone(created.phone),
      new Address(
        created.address!.id,
        created.address!.zipCode,
        created.address!.state,
        created.address!.city,
        created.address!.district,
        created.address!.street,
        created.address!.number,
        created.address!.complement
      ),
      created.userId,
    );
  }
}
