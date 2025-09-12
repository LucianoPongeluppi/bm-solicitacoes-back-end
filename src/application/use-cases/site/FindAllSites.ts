import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';

export class FindAllSites {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(): Promise<Site[]> {
    return await this.siteRepository.findAll();
  }
}
