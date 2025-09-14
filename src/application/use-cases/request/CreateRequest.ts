import { Request } from '@/domain/entities/Request';
import { Image } from '@/domain/entities/Image';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { CreateRequestDTO } from '@/application/dtos/RequestDTO';
import { RequestStatus } from '@/domain/enums/RequestStatus';
import { AppError } from '@/shared/error/AppError';

export class CreateRequest {
  constructor(
    private requestRepository: IRequestRepository,
    private categoryRepository: ICategoryRepository
  ) {}

  async execute(data: CreateRequestDTO): Promise<Request> {
    const category = await this.categoryRepository.findById(data.categoryId);

    if (!category) {
      throw new AppError('Categoria não encontrada', 404);
    }

    const images = data.images?.map((img) => new Image({ url: img.url })) || [];

    const request = new Request({
      siteId: data.siteId,
      status: RequestStatus.OPEN,
      date: data.date,
      description: data.description,
      category,
      images
    });
    console.log('CONTROLLER CREATE REQUEST', request);

    return await this.requestRepository.create(request);
  }
}
