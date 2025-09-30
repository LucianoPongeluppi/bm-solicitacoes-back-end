import { Request, Response } from 'express';
import { CreateCategory } from '@/application/use-cases/category/CreateCategory';
import { DeleteCategory } from '@/application/use-cases/category/DeleteCategory';
import { FindAllCategories } from '@/application/use-cases/category/FindAllCategories';
import { FindByIdCategory } from '@/application/use-cases/category/FindByIdCategory';
import { UpdateCategory } from '@/application/use-cases/category/UpdateCategory';
import { FindActiveCategories } from '@/application/use-cases/category/FindActiveCategories';
import { transformQueryParams } from '@/shared/utils/queryParamsTransformer';

export class CategoryController {
  constructor(
    private createCategory: CreateCategory,
    private findAllCategories: FindAllCategories,
    private findByIdCategory: FindByIdCategory,
    private findActiveCategories: FindActiveCategories,
    private updateCategory: UpdateCategory,
    private deleteCategory: DeleteCategory
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const category = await this.createCategory.execute(req.body);

    return res.status(201).json(category);
  }

  async findAll(req: Request, res: Response): Promise<Response> {
    const params = transformQueryParams(req.query, {
      excludeFields: []
    });

    const processedParams = {
      name: params.name as string | undefined,
      orderBy: params.orderBy as 'name' | 'createdAt' | undefined,
      order: params.order as 'asc' | 'desc' | undefined,
      page: params.page ? Number(params.page) : undefined,
      limit: params.limit ? Number(params.limit) : undefined,
    };

    const categories = await this.findAllCategories.execute(processedParams);

    return res.json(categories);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const category = await this.findByIdCategory.execute(id);

    return res.json(category);
  }

  async findActive(req: Request, res: Response): Promise<Response> {
    const categories = await this.findActiveCategories.execute();

    return res.json(categories);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const category = await this.updateCategory.execute(id, req.body);

    return res.json(category);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteCategory.execute(id);

    return res.sendStatus(204);
  }
}
