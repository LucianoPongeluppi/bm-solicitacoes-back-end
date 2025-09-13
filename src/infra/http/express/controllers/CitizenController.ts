import { Request, Response } from 'express';
import { ICitizenUseCases } from '@/application/interfaces/ICitizenUseCases';
import { CitizenPresenter } from '@/infra/http/express/presenters/CitizenPresenter';
import { AppError } from '@/shared/error/AppError';

export class CitizenController {
  constructor(private citizenUseCases: ICitizenUseCases) {}

  create = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.create(req.body);

      const viewModel = CitizenPresenter.toResponse(citizen);

      res.status(201).json(viewModel);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  findAll = async (_: Request, res: Response) => {
    try {
      const citizens = await this.citizenUseCases.findAll();

      const viewModel = CitizenPresenter.toListResponse(citizens);

      res.json(viewModel);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  async findById(req: Request, res: Response): Promise<Response> {
    try {
      const citizen = await this.citizenUseCases.findById(req.params.id);

      const viewModel = CitizenPresenter.toResponse(citizen);

      return res.json(viewModel);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }

  update = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.update(req.params.id, req.body);

      const viewModel = CitizenPresenter.toResponse(citizen);

      res.json(viewModel);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      await this.citizenUseCases.delete(req.params.id);

      res.status(204).send();
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };
}
