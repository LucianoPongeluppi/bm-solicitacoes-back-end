import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByCitizenId {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(citizenId: string): Promise<Site[]> {
    const sites = await this.siteRepository.findByCitizenId(citizenId);

    if (!sites || sites.length === 0) {
      throw new AppError('Nenhum sítio encontrado para este cidadão', 404);
    }

    return sites;
  }
}
