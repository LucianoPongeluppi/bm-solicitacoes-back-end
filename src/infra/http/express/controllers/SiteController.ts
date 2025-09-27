import { Request, Response } from 'express';
import { CreateSite } from '@/application/use-cases/site/CreateSite';
import { DeleteSite } from '@/application/use-cases/site/DeleteSite';
import { FindAllSites } from '@/application/use-cases/site/FindAllSites';
import { FindByIdSite } from '@/application/use-cases/site/FindByIdSite';
import { UpdateSite } from '@/application/use-cases/site/UpdateSite';
import { SitePresenter } from '@/infra/http/express/presenters/SitePresenter';
import { FindByCitizenId } from '@/application/use-cases/site/FindSiteByCitizenId';
import { AuthenticatedRequest } from '../types/AuthRequest';
import { transformQueryParams } from '@/shared/utils/queryParamsTransformer';

export class SiteController {
  constructor(
    private createSite: CreateSite,
    private findAllSites: FindAllSites,
    private findByIdSite: FindByIdSite,
    private findSitesByCitizenId: FindByCitizenId,
    private updateSite: UpdateSite,
    private deleteSite: DeleteSite
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const site = await this.createSite.execute(req.body);

    const viewModel = SitePresenter.toResponse(site);

    return res.status(201).json(viewModel);
  }

  async findAll(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const user = req.user;

    const params = transformQueryParams(req.query, {
      dateFields: ['startDate', 'endDate']
    });

    if (user) {
      params.userId = user.userType === 'CITIZEN' ? user.userId : undefined;
    }

    const sites = await this.findAllSites.execute(params);

    const viewModel = SitePresenter.toListResponse(sites);

    return res.json(viewModel);
  }

  async findById(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const { id } = req.params;

    const site = await this.findByIdSite.execute(id);

    const viewModel = SitePresenter.toResponse(site);

    return res.json(viewModel);
  }

  async findByCitizenId(req: Request, res: Response): Promise<Response> {
    const { citizenId } = req.params;
    const sites = await this.findSitesByCitizenId.execute(citizenId);

    const viewModel = SitePresenter.toListResponse(sites);

    return res.json(viewModel);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const site = await this.updateSite.execute(id, req.body);

    const viewModel = SitePresenter.toResponse(site);

    return res.json(viewModel);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteSite.execute(id);

    return res.sendStatus(204);
  }
}
