import { Request, Response } from 'express';
import { CreatePlantation } from '@/application/use-cases/plantation/CreatePlantation';
import { FindAllPlantations } from '@/application/use-cases/plantation/FindAllPlantations';
import { AppError } from '@/shared/error/AppError';

export class PlantationController {
  constructor(
    private createPlantation: CreatePlantation,
    private findAllPlantations: FindAllPlantations
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const plantation = await this.createPlantation.execute(req.body);

      res.status(201).json(plantation);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  findAll = async (_: Request, res: Response) => {
    try {
      const plantations = await this.findAllPlantations.execute();

      res.json(plantations);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };
}
