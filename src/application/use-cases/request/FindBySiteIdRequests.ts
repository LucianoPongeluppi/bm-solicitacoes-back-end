import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';

export class FindBySiteIdRequest {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(siteId: string): Promise<Request[]> {
    const requests = await this.requestRepository.findBySiteId(siteId);

    return requests ?? [];
  }
}
