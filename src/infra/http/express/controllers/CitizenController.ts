import { Request, Response } from 'express';
import { ICitizenUseCases } from '@/application/interfaces/ICitizenUseCases';
import { AppError } from '@/shared/error/AppError';

export class CitizenController {
  constructor(private citizenUseCases: ICitizenUseCases) {}

  create = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.create(req.body);
      res.status(201).json(citizen);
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
      res.json(citizens);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  findById = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.findById(req.params.id);
      res.json(citizen);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.update(req.params.id, req.body);
      res.json(citizen);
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