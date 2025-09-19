import { Request } from '@/domain/entities/Request';
import { IRequestRepository, FindAllRequestsParams } from '@/domain/repositories/IRequestRepository';

export class FindAllRequests {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(params: FindAllRequestsParams): Promise<Request[]> {
    const requests = await this.requestRepository.findAll(params);

    return requests ?? [];
  }
}
