import { Request, Response } from 'express';
import { CreatePlantation } from '@/application/use-cases/plantation/CreatePlantation';
import { FindAllPlantations } from '@/application/use-cases/plantation/FindAllPlantations';

export class PlantationController {
  constructor(
    private createPlantation: CreatePlantation,
    private findAllPlantations: FindAllPlantations
  ) {}

  create = async (req: Request, res: Response) => {
    const plantation = await this.createPlantation.execute(req.body);

    res.status(201).json(plantation);
  };

  findAll = async (_: Request, res: Response) => {
    const plantations = await this.findAllPlantations.execute();

    res.json(plantations);
  };
}
