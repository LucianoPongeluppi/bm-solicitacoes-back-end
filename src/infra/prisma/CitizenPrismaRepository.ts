import { Citizen } from '@/domain/entities/Citizen';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { prisma } from '@/config/prisma';
import { Address } from '@/domain/entities/Address';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';
import { AppError } from '@/shared/error/AppError';

type PrismaCitizen = {
    address: {
        number: number;
        citizenId: string | null;
        id: string;
        zipCode: string;
        state: string;
        city: string;
        district: string;
        street: string;
        complement: string | null;
        siteId: string | null;
    } | null;
} & {
    name: string;
    id: string;
    cpf: string;
    phone: string;
    isActive: boolean;
    userId: string;
};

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

  async findByUserId(userId: string): Promise<Citizen | null> {
    const citizen = await prisma.citizen.findUnique({
      where: { userId },
      include: { address: true },
    });

    return citizen ? this.mapToEntity(citizen) : null;
  }

  async update(id: string, data: Partial<Citizen>): Promise<Citizen> {
    const existing = await prisma.citizen.findUnique({
      where: { id },
      include: { address: true }
    });

    if (!existing || !existing.address) {
      throw new AppError('Cidadão não encontrado ou dados incompletos');
    }

    type UpdateData = {
      name?: string;
      phone?: string;
      address?: {
        update: {
          zipCode?: string;
          street?: string;
          number?: number;
          complement?: string | null;
          district?: string;
          city?: string;
          state?: string;
        };
      };
    };

    const updateData: UpdateData = {
      name: data.name ?? existing.name,
      phone: data.phone ? data.phone.getValue() : existing.phone,
    };

    if (data.address) {
      updateData.address = {
        update: {
          zipCode: data.address.zipCode ?? existing.address.zipCode,
          street: data.address.street ?? existing.address.street,
          number: data.address.number ?? existing.address.number,
          complement: data.address.complement ?? existing.address.complement,
          district: data.address.district ?? existing.address.district,
          city: data.address.city ?? existing.address.city,
          state: data.address.state ?? existing.address.state,
        }
      };
    }

    try {
      const updated = await prisma.citizen.update({
        where: { id },
        data: updateData,
        include: { address: true },
      });

      if (!updated || !updated.address) {
        throw new AppError('Erro ao atualizar cidadão: dados inválidos');
      }

      return this.mapToEntity(updated);
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Erro ao atualizar cidadão. Verifique os dados informados.');
    }
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.citizen.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Cidadão não encontrado');
    }

    await prisma.citizen.delete({ where: { id } });
  }

  private mapToEntity(citizen: PrismaCitizen): Citizen {
    if (!citizen.address) {
      throw new AppError('Cidadão sem endereço cadastrado');
    }

    const { citizenId: _citizenId, ...addressData } = citizen.address;

    return new Citizen({
      id: citizen.id,
      name: citizen.name,
      cpf: new Cpf(citizen.cpf),
      phone: new Phone(citizen.phone),
      address: new Address(addressData),
      userId: citizen.userId,
    });
  }
}
