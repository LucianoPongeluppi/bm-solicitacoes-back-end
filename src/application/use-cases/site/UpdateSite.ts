import { Site } from '@/domain/entities/Site';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { AppError } from '@/shared/error/AppError';

export class UpdateSite {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(input: {
    id: string;
    name: string;
    area: number;
    cropType: string;
    plantedQuantity: number;
    harvestedQuantity: number;
    workers: number;
  }): Promise<Site> {
    const site = await this.siteRepository.findById(input.id);
    if (!site) {
      throw new AppError('Site not found', 404);
    }

    site.name = input.name;
    site.area = input.area;
    site.cropType = input.cropType;
    site.plantedQuantity = input.plantedQuantity;
    site.harvestedQuantity = input.harvestedQuantity;
    site.workers = input.workers;

    return await this.siteRepository.update(site);
  }
}
