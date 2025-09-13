import { UpdateCategoryDTO } from '@/application/dtos/CategoryDTO';
import { Category } from '@/domain/entities/Category';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { AppError } from '@/shared/error/AppError';

export class UpdateCategory {
  constructor(private categoryRepository: ICategoryRepository) {}

  async execute(id: string, data: UpdateCategoryDTO): Promise<Category> {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoria não encontrada', 404);
    }

    Object.assign(category, data);

    return await this.categoryRepository.update(id, category);
  }
}
