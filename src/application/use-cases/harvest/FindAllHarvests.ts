import { Harvest } from '@/domain/entities/Harvest';
import { IHarvestRepository } from '@/domain/repositories/IHarvestRepository';

export class FindAllHarvests {
  constructor(private harvestRepository: IHarvestRepository) {}

  async execute(): Promise<Harvest[]> {
    return await this.harvestRepository.findAll();
  }
}
