import { Category } from '@/domain/entities/Category';

export interface FindAllCategoriesParams {
  name?: string;
  orderBy?: 'name' | 'createdAt';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface ICategoryRepository {
  create(category: Category): Promise<Category>;
  findAll(params?: FindAllCategoriesParams): Promise<Category[]>;
  findById(id: string): Promise<Category | null>;
  findActive(): Promise<Category[]>;
  update(id: string, category: Category): Promise<Category>;
  delete(id: string): Promise<void>;
}
