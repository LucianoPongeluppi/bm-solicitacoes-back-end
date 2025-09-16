import { Request, Response } from 'express';
import { CitizenPresenter } from '@/infra/http/express/presenters/CitizenPresenter';
import { CreateCitizen } from '@/application/use-cases/citizen/CreateCitizen';
import { FindAllCitizen } from '@/application/use-cases/citizen/FindAllCitizen';
import { FindByIdCitizen } from '@/application/use-cases/citizen/FindByIdCitizen';
import { UpdateCitizen } from '@/application/use-cases/citizen/UpdateCitizen';
import { DeleteCitizen } from '@/application/use-cases/citizen/DeleteCitizen';

export class CitizenController {
  constructor(
      private createCitizen: CreateCitizen,
      private findAllCitizens: FindAllCitizen,
      private findByIdCitizen: FindByIdCitizen,
      private updateCitizen: UpdateCitizen,
      private deleteCitizen: DeleteCitizen
  ) {}

  async create(req: Request, res: Response) {
    const citizen = await this.createCitizen.execute(req.body);

    const viewModel = CitizenPresenter.toResponse(citizen);

    res.status(201).json(viewModel);
  }

  async findAll(_: Request, res: Response) {
    const citizens = await this.findAllCitizens.execute();

    const viewModel = CitizenPresenter.toListResponse(citizens);

    res.json(viewModel);
  }

  async findById(req: Request, res: Response): Promise<Response> {
    const citizen = await this.findByIdCitizen.execute(req.params.id);

    const viewModel = CitizenPresenter.toResponse(citizen);

    return res.json(viewModel);
  }

  async update(req: Request, res: Response) {
    const citizen = await this.updateCitizen.execute(req.params.id, req.body);

    const viewModel = CitizenPresenter.toResponse(citizen);

    res.json(viewModel);
  }

  async delete(req: Request, res: Response) {
    await this.deleteCitizen.execute(req.params.id);

    res.status(204).send();
  }
}
