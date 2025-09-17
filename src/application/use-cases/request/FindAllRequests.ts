import { Request } from '@/domain/entities/Request';
import { IRequestRepository, FindAllParams } from '@/domain/repositories/IRequestRepository';

export class FindAllRequests {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(params: FindAllParams): Promise<Request[]> {
    const requests = await this.requestRepository.findAll(params);

    return requests ?? [];
  }
}
