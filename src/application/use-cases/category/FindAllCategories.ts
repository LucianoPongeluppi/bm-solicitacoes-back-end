import { Category } from '@/domain/entities/Category';
import { FindAllCategoriesParams, ICategoryRepository } from '@/domain/repositories/ICategoryRepository';

export class FindAllCategories {
  constructor(private categoryRepository: ICategoryRepository) {}

  async execute(params?: FindAllCategoriesParams): Promise<Category[]> {
    return await this.categoryRepository.findAll(params);
  }
}
