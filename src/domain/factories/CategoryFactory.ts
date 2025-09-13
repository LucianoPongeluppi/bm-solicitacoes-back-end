import { Category } from '@/domain/entities/Category';

export class CategoryFactory {
  static create(data: {
    id?: string;
    name: string;
    color: string;
    isActive?: boolean;
  }): Category {

    return new Category({
      id: data.id,
      name: data.name,
      color: data.color,
      isActive: data.isActive ?? true,
    });
  }
}
