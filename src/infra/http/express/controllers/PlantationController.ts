import { Request, Response } from 'express';
import { CreatePlantation } from '@/application/use-cases/plantation/CreatePlantation';
import { FindAllPlantations } from '@/application/use-cases/plantation/FindAllPlantations';
import { UpdatePlantation } from '@/application/use-cases/plantation/UpdatePlantation';
import { DeletePlantation } from '@/application/use-cases/plantation/DeletePlantation';
import { FindBySiteIdPlantation } from '@/application/use-cases/plantation/FindBySiteIdPlantation';
import { FindByIdPlantation } from '@/application/use-cases/plantation/FindByIdPlantation';

export class PlantationController {
  constructor(
    private createPlantation: CreatePlantation,
    private findAllPlantations: FindAllPlantations,
    private findByIdPlantation: FindByIdPlantation,
    private findBySiteIdPlantation: FindBySiteIdPlantation,
    private updatePlantation: UpdatePlantation,
    private deletePlantation: DeletePlantation
  ) {}

  async create(req: Request, res: Response) {
    const plantation = await this.createPlantation.execute(req.body);

    res.status(201).json(plantation);
  }

  async findAll(_: Request, res: Response) {
    const plantations = await this.findAllPlantations.execute();

    res.json(plantations);
  }

  async findById(req: Request, res: Response) {
    const { id } = req.params;
    const plantation = await this.findByIdPlantation.execute(id);

    res.json(plantation);
  }

  async findBySiteId(req: Request, res: Response) {
    const { siteId } = req.params;
    const params = req.query;

    const processedParams = {
      ...params,
      siteId,
    };

    const plantations = await this.findBySiteIdPlantation.execute(processedParams);

    res.json(plantations);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const plantation = await this.updatePlantation.execute(id, req.body);

    res.json(plantation);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.deletePlantation.execute(id);
    res.status(204).send();
  }
}
