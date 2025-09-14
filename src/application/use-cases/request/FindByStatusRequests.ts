import { Request } from '@/domain/entities/Request';
import { RequestStatus } from '@/domain/enums/RequestStatus';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';

export class FindByStatusRequest {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(status: RequestStatus): Promise<Request[]> {
    const requests = await this.requestRepository.findByStatus(status);

    return requests ?? [];
  }
}
