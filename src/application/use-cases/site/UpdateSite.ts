import { UpdateSiteDTO } from '@/application/dtos/SiteDTO';
import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { AppError } from '@/shared/error/AppError';

export class UpdateSite {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(id: string, data: UpdateSiteDTO): Promise<Site> {
    const site = await this.siteRepository.findById(id);
    if (!site) {
      throw new AppError('Sítio não encontrado', 404);
    }

    Object.assign(site, data);

    return await this.siteRepository.update(id, site);
  }
}
