import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteRequest {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(id: string): Promise<void> {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new AppError('Request not found', 404);
    }

    await this.requestRepository.delete(id);
  }
}
