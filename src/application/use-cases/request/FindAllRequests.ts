import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';

export class FindAllRequests {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(): Promise<Request[]> {
    return await this.requestRepository.findAll();
  }
}
