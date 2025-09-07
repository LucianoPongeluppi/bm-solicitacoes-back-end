import { Citizen } from '@/domain/entities/Citizen';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { prisma } from '@/config/prisma';
import { Address } from '@/domain/entities/Address';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';
import { AppError } from '@/shared/error/AppError';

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
            street: citizen.address.street,
            number: citizen.address.number,
            complement: citizen.address.complement,
            district: citizen.address.district,
            city: citizen.address.city,
            state: citizen.address.state,
          },
        },
      },
      include: { address: true },
    });

    return this.mapToEntity(created);
  }

  async findAll(): Promise<Citizen[]> {
    const citizens = await prisma.citizen.findMany({ include: { address: true } });

    return citizens.map(this.mapToEntity);
  }

  async findById(id: string): Promise<Citizen | null> {
    const citizen = await prisma.citizen.findUnique({
      where: { id },
      include: { address: true },
    });

    return citizen ? this.mapToEntity(citizen) : null;
  }

  async update(id: string, data: Partial<Citizen>): Promise<Citizen> {
    const existing = await prisma.citizen.findUnique({
      where: { id },
      include: { address: true }
    });

    if (!existing) {
      throw new AppError('Cidadão não encontrado');
    }

    const updateData: any = {};

    if (data.name) updateData.name = data.name;
    if (data.phone) updateData.phone = data.phone.getValue();
    if (data.address) {
      updateData.address = {
        update: {
          zipCode: data.address.zipCode,
          street: data.address.street,
          number: data.address.number,
          complement: data.address.complement,
          district: data.address.district,
          city: data.address.city,
          state: data.address.state,
        }
      };
    }

    const updated = await prisma.citizen.update({
      where: { id },
      data: updateData,
      include: { address: true },
    });

    return this.mapToEntity(updated);
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.citizen.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Cidadão não encontrado');
    }

    await prisma.citizen.delete({ where: { id } });
  }

  private mapToEntity(citizen: any): Citizen {
    return new Citizen({
      id: citizen.id,
      name: citizen.name,
      cpf: new Cpf(citizen.cpf),
      phone: new Phone(citizen.phone),
      address: new Address(citizen.address),
      userId: citizen.userId,
    });
  }
}
