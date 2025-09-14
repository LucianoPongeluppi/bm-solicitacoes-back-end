import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';

export class FindByCitizenIdRequest {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(citizenId: string): Promise<Request[]> {
    const requests = await this.requestRepository.findByCitizenId(citizenId);

    return requests ?? [];
  }
}
