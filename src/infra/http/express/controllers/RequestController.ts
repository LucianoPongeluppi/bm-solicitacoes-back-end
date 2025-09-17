import { Request, Response } from 'express';
import { CreateRequest } from '@/application/use-cases/request/CreateRequest';
import { FindAllRequests } from '@/application/use-cases/request/FindAllRequests';
import { FindByIdRequest } from '@/application/use-cases/request/FindByIdRequest';
import { UpdateRequest } from '@/application/use-cases/request/UpdateRequest';
import { DeleteRequest } from '@/application/use-cases/request/DeleteRequest';
import { FindByCitizenIdRequest } from '@/application/use-cases/request/FindByCitizenIdRequests';
import { FindByStatusRequest } from '@/application/use-cases/request/FindByStatusRequests';
import { FindBySiteIdRequest } from '@/application/use-cases/request/FindBySiteIdRequests';
import { RequestStatus } from '@/domain/enums/RequestStatus';

export class RequestController {
  constructor(
    private createRequest: CreateRequest,
    private findAllRequests: FindAllRequests,
    private findByIdRequest: FindByIdRequest,
    private findByCitizenIdRequest: FindByCitizenIdRequest,
    private findByStatusRequest: FindByStatusRequest,
    private findBySiteIdRequest: FindBySiteIdRequest,
    private updateRequest: UpdateRequest,
    private deleteRequest: DeleteRequest
  ) {}

  async create(req: Request, res: Response) {
    const request = await this.createRequest.execute(req.body);

    res.status(201).json(request);
  }

  async findAll(req: Request, res: Response) {
    const params = req.query;

    const processedParams = {
      ...params,
      startDate: params.startDate ? new Date(params.startDate as string) : undefined,
      endDate: params.endDate ? new Date(params.endDate as string) : undefined,
    };

    const requests = await this.findAllRequests.execute(processedParams);

    res.json(requests);
  }

  async findById(req: Request, res: Response) {
    const { id } = req.params;
    const request = await this.findByIdRequest.execute(id);

    res.json(request);
  }

  async findByCitizenId(req: Request, res: Response) {
    const { citizenId } = req.params;
    const requests = await this.findByCitizenIdRequest.execute(citizenId);
    res.json(requests);
  }

  async findByStatus(req: Request, res: Response) {
    const { status } = req.params;

    const statusEnum = RequestStatus[status as keyof typeof RequestStatus];

    if (!statusEnum) {
      return res.status(400).json({ message: 'Status inválido' });
    }

    const requests = await this.findByStatusRequest.execute(statusEnum);
    res.json(requests);
  }

  async findBySiteId(req: Request, res: Response) {
    const { siteId } = req.params;
    const requests = await this.findBySiteIdRequest.execute(siteId);
    res.json(requests);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const request = await this.updateRequest.execute(id, req.body);

    res.json(request);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;

    await this.deleteRequest.execute(id);

    res.sendStatus(204);
  }
}
