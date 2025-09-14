import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByIdRequest {
  constructor(private requestRepository: IRequestRepository) {}

  async execute(id: string): Promise<Request> {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new AppError('Registro de problema não encontrado', 404);
    }

    return request;
  }
}
