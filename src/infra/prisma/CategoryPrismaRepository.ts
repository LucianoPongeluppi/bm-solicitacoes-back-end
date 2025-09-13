import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { prisma } from '@/config/prisma';
import { AppError } from '@/shared/error/AppError';
import { Category } from '@/domain/entities/Category';

type PrismaCategory = {
    id: string;
    name: string;
    color: string;
    isActive: boolean;
};

export class CategoryPrismaRepository implements ICategoryRepository {
  async create(category: Category): Promise<Category> {
    const created = await prisma.category.create({
      data: {
        name: category.name,
        color: category.color,
        isActive: category.isActive,
      },
    });

    return this.mapToEntity(created);
  }

  async findAll(): Promise<Category[]> {
    const categories = await prisma.category.findMany();

    return categories.map(this.mapToEntity);
  }

  async findById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: { id },
    });

    return category ? this.mapToEntity(category) : null;
  }

  async findActive(): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
    });

    return categories.map(this.mapToEntity);
  }

  async update(id: string, data: Partial<Category>): Promise<Category> {
    const existing = await prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new AppError('Categoria não encontrada');
    }

    const updateData = {
      name: data.name ?? existing.name,
      color: data.color ?? existing.color,
      isActive: data.isActive ?? existing.isActive,
    };

    try {
      const updated = await prisma.category.update({
        where: { id },
        data: updateData,
      });

      return this.mapToEntity(updated);
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Erro ao atualizar categoria. Verifique os dados informados.');
    }
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Categoria não encontrada');
    }

    await prisma.category.delete({ where: { id } });
  }

  private mapToEntity(category: PrismaCategory): Category {

    return new Category({
      id: category.id,
      name: category.name,
      color: category.color,
      isActive: category.isActive,
    });
  }
}
