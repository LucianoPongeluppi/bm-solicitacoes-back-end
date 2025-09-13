import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteCategory {
  constructor(private categoryRepository: ICategoryRepository) {}

  async execute(id: string): Promise<void> {
    const category = await this.categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoria não encontrada', 404);
    }

    await this.categoryRepository.delete(id);
  }
}
