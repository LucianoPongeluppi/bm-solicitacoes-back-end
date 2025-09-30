import { Request, Response } from 'express';
import { CreateCropType } from '@/application/use-cases/cropType/CreateCropType';
import { DeleteCropType } from '@/application/use-cases/cropType/DeleteCropType';
import { FindAllCropTypes } from '@/application/use-cases/cropType/FindAllCropTypes';
import { FindByIdCropType } from '@/application/use-cases/cropType/FindByIdCropType';
import { UpdateCropType } from '@/application/use-cases/cropType/UpdateCropType';
import { FindActiveCropTypes } from '@/application/use-cases/cropType/FindActiveCropTypes';
import { transformQueryParams } from '@/shared/utils/queryParamsTransformer';

export class CropTypeController {
  constructor(
    private createCropType: CreateCropType,
    private findAllCropTypes: FindAllCropTypes,
    private findByIdCropType: FindByIdCropType,
    private findActiveCropTypes: FindActiveCropTypes,
    private updateCropType: UpdateCropType,
    private deleteCropType: DeleteCropType
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const cropType = await this.createCropType.execute(req.body);

    return res.status(201).json(cropType);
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

    const cropTypes = await this.findAllCropTypes.execute(processedParams);

    return res.json(cropTypes);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const cropType = await this.findByIdCropType.execute(id);

    return res.json(cropType);
  }

  async findActive(req: Request, res: Response): Promise<Response> {
    const cropTypes = await this.findActiveCropTypes.execute();

    return res.json(cropTypes);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const cropType = await this.updateCropType.execute(id, req.body);

    return res.json(cropType);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteCropType.execute(id);

    return res.sendStatus(204);
  }
}
