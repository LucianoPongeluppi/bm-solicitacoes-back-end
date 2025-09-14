import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByIdSite {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(id: string): Promise<Site> {
    const site = await this.siteRepository.findById(id);
    if (!site) {
      throw new AppError('Sítio não encontrado', 404);
    }

    return site;
  }
}
