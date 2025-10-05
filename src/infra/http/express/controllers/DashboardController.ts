import { Request, Response } from 'express';
import { GetSystemOverview } from '@/application/use-cases/dashboard/GetSystemOverview';
import { DashboardFiltersDTO } from '@/application/dtos/DashboardDTO';
import { transformQueryParams } from '@/shared/utils/queryParamsTransformer';

export class DashboardController {
  constructor(
    private getSystemOverview: GetSystemOverview
  ) {}

  async getOverview(req: Request, res: Response) {
    const filters = transformQueryParams(req.query, {
      dateFields: ['startDate', 'endDate']
    }) as DashboardFiltersDTO;

    const overview = await this.getSystemOverview.execute(filters);

    res.status(200).json(overview);
  }
}
