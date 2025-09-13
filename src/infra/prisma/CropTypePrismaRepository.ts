import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';
import { CropType } from '@/domain/entities/CropType';

type PrismaCropType = {
    id: string;
    name: string;
    isActive: boolean;
    description: string | null;
    colorHexadecimal: string;
};

export class CropTypePrismaRepository implements ICropTypeRepository {
  async create(cropType: CropType): Promise<CropType> {
    const created = await prisma.cropType.create({
      data: {
        name: cropType.name,
        description: cropType.description ?? null,
        colorHexadecimal: cropType.colorHexadecimal,
        isActive: cropType.isActive,
      },
    });

    return this.mapToEntity(created);
  }

  async findAll(): Promise<CropType[]> {
    const cropTypes = await prisma.cropType.findMany();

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
      colorHexadecimal: data.colorHexadecimal?? existing.colorHexadecimal,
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
      colorHexadecimal: cropType.colorHexadecimal,
      isActive: cropType.isActive,
    });
  }
}
