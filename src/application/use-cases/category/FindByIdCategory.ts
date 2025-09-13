import { Category } from '@/domain/entities/Category';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByIdCategory {
  constructor(private categoryRepository: ICategoryRepository) {}

  async execute(id: string): Promise<Category> {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoria não encontrada', 404);
    }

    return category;
  }
}
