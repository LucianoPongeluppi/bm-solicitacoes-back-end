import { Request, Response } from 'express';
import { CreateHarvest } from '@/application/use-cases/harvest/CreateHarvest';
import { DeleteHarvest } from '@/application/use-cases/harvest/DeleteHarvest';
import { FindAllHarvests } from '@/application/use-cases/harvest/FindAllHarvests';
import { FindByPlantationIdHarvests } from '@/application/use-cases/harvest/FindByPlantationIdHarvests';
import { AuthenticatedRequest } from '../types/AuthRequest';

export class HarvestController {
  constructor(
    private createHarvest: CreateHarvest,
    private findAllHarvests: FindAllHarvests,
    private findByPlantationIdHarvests: FindByPlantationIdHarvests,
    private deleteHarvest: DeleteHarvest
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const harvest = await this.createHarvest.execute(req.body);

    return res.status(201).json(harvest);
  }

  async findAll(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const harvests = await this.findAllHarvests.execute();

    return res.json(harvests);
  }

  async findByPlantationId(req: Request, res: Response): Promise<Response> {
    const { plantationId } = req.params;
    const harvests = await this.findByPlantationIdHarvests.execute(plantationId);

    return res.json(harvests);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteHarvest.execute(id);

    return res.sendStatus(204);
  }
}
