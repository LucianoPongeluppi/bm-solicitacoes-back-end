import { CreateSiteDTO } from '@/application/dtos/SiteDTO';
import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';

export class CreateSite {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(data: CreateSiteDTO): Promise<Site> {
    const site = new Site({
      citizenId: data.citizenId,
      name: data.name,
      areaInKm: data.areaInKm,
      latitude: data.latitude,
      longitude: data.longitude,
      workers: data.workers,
      address: data.address
    });

    return await this.siteRepository.create(site);
  }
}
