import { IHarvestRepository } from '@/domain/repositories/IHarvestRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';
import { Harvest } from '@/domain/entities/Harvest';

type PrismaHarvest = {
  id: string;
  quantityInKg: number;
  harvestDate: Date;
  plantationId: string;
  createdAt: Date;
  updatedAt: Date;
};

export class HarvestPrismaRepository implements IHarvestRepository {
  async create(harvest: Harvest): Promise<Harvest> {
    const created = await prisma.harvest.create({
      data: {
        quantityInKg: harvest.quantityInKg,
        harvestDate: harvest.harvestDate,
        plantationId: harvest.plantationId,
      },
    });

    return this.mapToEntity(created);
  }

  async findAll(): Promise<Harvest[]> {
    const harvests = await prisma.harvest.findMany({
      orderBy: {
        harvestDate: 'desc',
      },
    });

    return harvests.map(this.mapToEntity);
  }

  async findById(id: string): Promise<Harvest | null> {
    const harvest = await prisma.harvest.findUnique({
      where: { id },
    });

    return harvest ? this.mapToEntity(harvest) : null;
  }

  async findByPlantationId(plantationId: string): Promise<Harvest[]> {
    const harvests = await prisma.harvest.findMany({
      where: { plantationId },
      orderBy: {
        harvestDate: 'desc',
      },
    });

    return harvests.map(this.mapToEntity);
  }

  async update(id: string, harvest: Harvest): Promise<Harvest> {

    const existing = await prisma.harvest.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Colheita não encontrada');
    }

    const updated = await prisma.harvest.update({
      where: { id },
      data: {
        quantityInKg: harvest.quantityInKg,
        harvestDate: harvest.harvestDate,
      },
    });

    return this.mapToEntity(updated);

  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.harvest.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Colheita não encontrada');
    }

    await prisma.harvest.delete({ where: { id } });
  }

  private mapToEntity(harvest: PrismaHarvest): Harvest {
    return new Harvest({
      id: harvest.id,
      quantityInKg: harvest.quantityInKg,
      harvestDate: harvest.harvestDate,
      plantationId: harvest.plantationId,
      createdAt: harvest.createdAt,
      updatedAt: harvest.updatedAt,
    });
  }
}
