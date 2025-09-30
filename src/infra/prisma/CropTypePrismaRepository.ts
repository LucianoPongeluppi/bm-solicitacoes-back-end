import { ICropTypeRepository, FindAllCropTypesParams } from '@/domain/repositories/ICropTypeRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';
import { CropType } from '@/domain/entities/CropType';
import { Prisma } from '@prisma/client';

type PrismaCropType = {
    id: string;
    name: string;
    isActive: boolean;
    description: string | null;
};

export class CropTypePrismaRepository implements ICropTypeRepository {
  async create(cropType: CropType): Promise<CropType> {
    const created = await prisma.cropType.create({
      data: {
        name: cropType.name,
        description: cropType.description ?? null,
        isActive: cropType.isActive,
      },
    });

    return this.mapToEntity(created);
  }

  async findAll(params?: FindAllCropTypesParams): Promise<CropType[]> {
    const where: Prisma.CropTypeWhereInput = {};

    if (params?.name) {
      where.name = {
        contains: params.name,
        mode: 'insensitive'
      };
    }

    const orderBy: Prisma.CropTypeOrderByWithRelationInput = {};
    const orderField = params?.orderBy;
    const orderDirection = params?.order;

    if (orderField === 'name') {
      orderBy.name = orderDirection;
    } else if (orderField === 'createdAt') {
      orderBy.createdAt = orderDirection;
    }

    const page = params?.page || 1;
    const limit = params?.limit || 25;
    const skip = (page - 1) * limit;

    const cropTypes = await prisma.cropType.findMany({
      where,
      orderBy,
      skip,
      take: limit,
    });

    return cropTypes.map(this.mapToEntity);
  }

  async findById(id: string): Promise<CropType | null> {
    const cropType = await prisma.cropType.findUnique({
      where: { id },
    });

    return cropType ? this.mapToEntity(cropType) : null;
  }

  async findActive(): Promise<CropType[]> {
    const cropTypes = await prisma.cropType.findMany({
      where: { isActive: true },
    });

    return cropTypes.map(this.mapToEntity);
  }

  async update(id: string, data: Partial<CropType>): Promise<CropType> {
    const existing = await prisma.cropType.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new AppError('Tipo de cultura não encontrada');
    }

    const updateData = {
      name: data.name ?? existing.name,
      description: data.description ?? existing.description,
      isActive: data.isActive ?? existing.isActive,
    };

    try {
      const updated = await prisma.cropType.update({
        where: { id },
        data: updateData,
      });

      return this.mapToEntity(updated);
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Erro ao atualizar tipo de cultura. Verifique os dados informados.');
    }
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.cropType.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Tipo de cultura não encontrada');
    }

    await prisma.cropType.delete({ where: { id } });
  }

  private mapToEntity(cropType: PrismaCropType): CropType {

    return new CropType({
      id: cropType.id,
      name: cropType.name,
      description: cropType.description ?? undefined,
      isActive: cropType.isActive,
    });
  }
}
