import { Site } from '@/domain/entities/Site';
import { FindAllSitesParams, ISiteRepository } from '@/domain/repositories/ISiteRepository';

export class FindAllSites {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(params: FindAllSitesParams): Promise<Site[]> {
    return await this.siteRepository.findAll(params);
  }
}
