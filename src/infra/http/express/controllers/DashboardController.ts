import { Request, Response } from 'express';
import { GetSystemOverview } from '@/application/use-cases/dashboard/GetSystemOverview';
import { DashboardFiltersDTO } from '@/application/dtos/DashboardDTO';

export class DashboardController {
  constructor(
    private getSystemOverview: GetSystemOverview
  ) {}

  async getOverview(req: Request, res: Response) {
    const filters: DashboardFiltersDTO = {};

    if (req.query.startDate) {
      filters.startDate = new Date(req.query.startDate as string);
    }

    if (req.query.endDate) {
      filters.endDate = new Date(req.query.endDate as string);
    }

    if (req.query.cropTypeId) {
      filters.cropTypeId = req.query.cropTypeId as string;
    }

    if (req.query.categoryId) {
      filters.categoryId = req.query.categoryId as string;
    }

    const overview = await this.getSystemOverview.execute(filters);

    res.status(200).json(overview);
  }
}
