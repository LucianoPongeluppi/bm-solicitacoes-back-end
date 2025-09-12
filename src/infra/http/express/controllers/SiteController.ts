import { Request, Response } from 'express';
import { CreateSite } from '@/application/use-cases/site/CreateSite';
import { DeleteSite } from '@/application/use-cases/site/DeleteSite';
import { FindAllSites } from '@/application/use-cases/site/FindAllSites';
import { FindByIdSite } from '@/application/use-cases/site/FindByIdSite';
import { UpdateSite } from '@/application/use-cases/site/UpdateSite';

export class SiteController {
  constructor(
    private createSite: CreateSite,
    private findAllSites: FindAllSites,
    private findByIdSite: FindByIdSite,
    private updateSite: UpdateSite,
    private deleteSite: DeleteSite
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const site = await this.createSite.execute(req.body);

    return res.status(201).json(site);
  }

  async findAll(req: Request, res: Response): Promise<Response> {
    const sites = await this.findAllSites.execute();

    return res.json(sites);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const site = await this.findByIdSite.execute(id);

    return res.json(site);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { name, area, cropType, plantedQuantity, harvestedQuantity, workers } = req.body;
    const site = await this.updateSite.execute({
      id,
      name,
      area,
      cropType,
      plantedQuantity,
      harvestedQuantity,
      workers
    });

    return res.json(site);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteSite.execute(id);

    return res.sendStatus(204);
  }
}
