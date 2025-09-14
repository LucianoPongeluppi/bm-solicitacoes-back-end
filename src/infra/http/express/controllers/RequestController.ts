import { Request, Response } from 'express';
import { CreateRequest } from '@/application/use-cases/request/CreateRequest';
import { FindAllRequests } from '@/application/use-cases/request/FindAllRequests';
import { FindByIdRequest } from '@/application/use-cases/request/FindByIdRequest';
import { UpdateRequest } from '@/application/use-cases/request/UpdateRequest';
import { DeleteRequest } from '@/application/use-cases/request/DeleteRequest';
import { AppError } from '@/shared/error/AppError';

export class RequestController {
  constructor(
    private createRequest: CreateRequest,
    private findAllRequests: FindAllRequests,
    private findByIdRequest: FindByIdRequest,
    private updateRequest: UpdateRequest,
    private deleteRequest: DeleteRequest
  ) {}

  async create(req: Request, res: Response) {
    try {
      const request = await this.createRequest.execute(req.body);

      res.status(201).json(request);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }

  async findAll(_: Request, res: Response) {
    try {
      const requests = await this.findAllRequests.execute();

      res.json(requests);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const request = await this.findByIdRequest.execute(id);

      res.json(request);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const request = await this.updateRequest.execute(id, req.body);

      res.json(request);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await this.deleteRequest.execute(id);

      res.sendStatus(204);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      throw error;
    }
  }
}
