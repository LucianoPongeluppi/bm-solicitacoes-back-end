import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { UpdateRequestDTO } from '@/application/dtos/RequestDTO';
import { AppError } from '@/shared/error/AppError';

export class UpdateRequest {
  constructor(
    private requestRepository: IRequestRepository,
    private categoryRepository: ICategoryRepository
  ) {}

  async execute(id: string, data: UpdateRequestDTO): Promise<Request> {
    const existingRequest = await this.requestRepository.findById(id);

    if (!existingRequest) {
      throw new AppError('Registro de problema não encontrado', 404);
    }

    let category = existingRequest.category;

    if (data.categoryId) {
      const foundCategory = await this.categoryRepository.findById(data.categoryId);
      if (!foundCategory) {
        throw new AppError('Categoria não encontrada', 404);
      }
      category = foundCategory;
    }

    const updatedRequest = new Request({
      id: existingRequest.id,
      siteId: existingRequest.siteId,
      status: data.status || existingRequest.status,
      date: data.date || existingRequest.date,
      description: data.description || existingRequest.description,
      category,
      images: existingRequest.images
    });

    return await this.requestRepository.update(updatedRequest);
  }
}
