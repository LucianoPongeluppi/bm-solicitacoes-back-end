import { Plantation } from '@/domain/entities/Plantation';
import { CropType } from '@/domain/entities/CropType';
import { Harvest } from '@/domain/entities/Harvest';
import { FindBySiteIdPlantationParams, IPlantationRepository } from '@/domain/repositories/IPlantationRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';
import { Prisma } from '@prisma/client';
import { PlantationStatus } from '@/domain/enums/PlantationStatus';

type PrismaCropType = Prisma.PlantationGetPayload<{
  include: {
    cropType: true;
    harvest: true;
  };
}>;

export class PlantationPrismaRepository implements IPlantationRepository {
  async create(plantation: Plantation): Promise<Plantation> {
    const created = await prisma.plantation.create({
      data: {
        plot: plantation.plot || 'Plot-' + Date.now(),
        areaInSquareMt: plantation.areaInSquareMt,
        plantedQuantity: plantation.plantedQuantity,
        plantedDate: plantation.plantedDate,
        status: plantation.status,
        siteId: plantation.siteId,
        cropTypeId: plantation.cropType.id!
      },
      include: {
        cropType: true,
        harvest: true
      }
    });

    return this.mapToDomain(created);
  }

  async findById(id: string): Promise<Plantation | null> {
    const plantation = await prisma.plantation.findUnique({
      where: { id },
      include: {
        cropType: true,
        harvest: true
      }
    });

    if (!plantation) return null;

    return this.mapToDomain(plantation);
  }

  async findAll(): Promise<Plantation[]> {
    const plantations = await prisma.plantation.findMany({
      include: {
        cropType: true,
        harvest: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return plantations.map(plantation => this.mapToDomain(plantation));
  }

  async findBySiteId(params: FindBySiteIdPlantationParams): Promise<Plantation[]> {
    const { siteId, status } = params;

    const plantations = await prisma.plantation.findMany({
      where: { siteId, status },
      include: {
        cropType: true,
        harvest: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return plantations.map(plantation => this.mapToDomain(plantation));
  }

  async findByCropTypeId(cropTypeId: string): Promise<Plantation[]> {
    const plantations = await prisma.plantation.findMany({
      where: { cropTypeId },
      include: {
        cropType: true,
        harvest: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return plantations.map(plantation => this.mapToDomain(plantation));
  }

  async update(id: string, plantationData: Partial<Plantation>): Promise<Plantation> {
    const existing = await prisma.plantation.findUnique({
      where: { id },

    });

    if (!existing) {
      throw new AppError('Plantação não encontrada ou dados incompletos');
    }

    const updateData = {
      areaInSquareMt: plantationData.areaInSquareMt ?? existing.areaInSquareMt,
      plantedQuantity: plantationData.plantedQuantity ?? existing.plantedQuantity,
      plantedDate: plantationData.plantedDate ?? existing.plantedDate,
      status: plantationData.status ?? existing.status,
      cropTypeId: plantationData.cropType?.id ?? undefined,
    };

    const updated = await prisma.plantation.update({
      where: { id },
      data: updateData,
      include: {
        cropType: true,
        harvest: true
      }
    });

    return this.mapToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.plantation.delete({
      where: { id }
    });
  }

  private mapToDomain(prismaPlantation: PrismaCropType): Plantation {
    const cropType = new CropType({
      id: prismaPlantation.cropType.id,
      name: prismaPlantation.cropType.name,
      description: prismaPlantation.cropType.description ?? undefined,
      isActive: prismaPlantation.cropType.isActive
    });

    const harvests = prismaPlantation.harvest.map(harvest => new Harvest({
      id: harvest.id,
      quantityInKg: harvest.quantityInKg,
      harvestDate: harvest.harvestDate,
      plantationId: harvest.plantationId,
      createdAt: harvest.createdAt,
      updatedAt: harvest.updatedAt
    }));

    return new Plantation({
      id: prismaPlantation.id,
      plot: prismaPlantation.plot,
      areaInSquareMt: prismaPlantation.areaInSquareMt,
      plantedQuantity: prismaPlantation.plantedQuantity,
      plantedDate: prismaPlantation.plantedDate,
      status: prismaPlantation.status as PlantationStatus,
      siteId: prismaPlantation.siteId,
      cropType,
      harvests
    });
  }
}
