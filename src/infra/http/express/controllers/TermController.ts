import { Request, Response } from 'express';
import { UpsertTerm } from '@/application/use-cases/Term/UpsertTerm';
import { FindByTypeTerm } from '@/application/use-cases/Term/FindByTypeTerm';
import { DeleteTerm } from '@/application/use-cases/Term/DeleteTerm';

export class TermController {
  constructor(
    private upsertTerm: UpsertTerm,
    private findByTypeTerm: FindByTypeTerm,
    private deleteTerm: DeleteTerm
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const cropType = await this.upsertTerm.execute(req.body);

    return res.status(201).json(cropType);
  }

  async findByType(req: Request, res: Response): Promise<Response> {
    const { type } = req.params;

    const terms = await this.findByTypeTerm.execute(type);

    return res.json(terms);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    await this.deleteTerm.execute(id);

    return res.sendStatus(204);
  }
}
