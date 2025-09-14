import { Plantation } from '@/domain/entities/Plantation';
import { CropType } from '@/domain/entities/CropType';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';

type PrismaCropType = {
    cropType: {
        id: string;
        isActive: boolean;
        name: string;
        description: string | null;
        colorHexadecimal: string;
    };
} & {
    id: string;
    areaInKm: number;
    plantedQuantityInKg: number;
    plantedDate: Date;
    harvestedQuantityInKg: number | null;
    harvestedDate: Date | null;
    isActive: boolean;
    siteId: string;
    cropTypeId: string;
};

export class PlantationPrismaRepository implements IPlantationRepository {
  async create(plantation: Plantation): Promise<Plantation> {
    const created = await prisma.plantation.create({
      data: {
        areaInKm: plantation.areaInKm,
        plantedQuantityInKg: plantation.plantedQuantityInKg,
        plantedDate: plantation.plantedDate,
        harvestedQuantityInKg: plantation.harvestedQuantityInKg,
        harvestedDate: plantation.harvestedDate,
        isActive: plantation.isActive,
        siteId: plantation.siteId,
        cropTypeId: plantation.cropType.id!
      },
      include: {
        cropType: true
      }
    });

    return this.mapToDomain(created);
  }

  async findById(id: string): Promise<Plantation | null> {
    const plantation = await prisma.plantation.findUnique({
      where: { id },
      include: {
        cropType: true
      }
    });

    if (!plantation) return null;

    return this.mapToDomain(plantation);
  }

  async findAll(): Promise<Plantation[]> {
    const plantations = await prisma.plantation.findMany({
      include: {
        cropType: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return plantations.map(plantation => this.mapToDomain(plantation));
  }

  async findBySiteId(siteId: string): Promise<Plantation[]> {
    const plantations = await prisma.plantation.findMany({
      where: { siteId },
      include: {
        cropType: true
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
        cropType: true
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
      areaInKm: plantationData.areaInKm ?? existing.areaInKm,
      plantedQuantityInKg: plantationData.plantedQuantityInKg ?? existing.plantedQuantityInKg,
      plantedDate: plantationData.plantedDate ?? existing.plantedDate,
      harvestedQuantityInKg: plantationData.harvestedQuantityInKg ?? existing.harvestedQuantityInKg,
      harvestedDate: plantationData.harvestedDate ?? existing.harvestedDate,
      isActive: plantationData.isActive ?? existing.isActive,
      cropTypeId: plantationData.cropType?.id ?? undefined,
    };

    const updated = await prisma.plantation.update({
      where: { id },
      data: updateData,
      include: {
        cropType: true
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
      colorHexadecimal: prismaPlantation.cropType.colorHexadecimal,
      description: prismaPlantation.cropType.description ?? undefined,
      isActive: prismaPlantation.cropType.isActive
    });

    return new Plantation({
      id: prismaPlantation.id,
      areaInKm: prismaPlantation.areaInKm,
      plantedQuantityInKg: prismaPlantation.plantedQuantityInKg,
      plantedDate: prismaPlantation.plantedDate,
      harvestedQuantityInKg: prismaPlantation.harvestedQuantityInKg,
      harvestedDate: prismaPlantation.harvestedDate,
      isActive: prismaPlantation.isActive,
      siteId: prismaPlantation.siteId,
      cropType
    });
  }
}
