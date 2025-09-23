import { IHarvestRepository } from '@/domain/repositories/IHarvestRepository';

export class FindByPlantationIdHarvests {
  constructor(private harvestRepository: IHarvestRepository) {}

  async execute(plantationId: string) {
    const harvests = await this.harvestRepository.findByPlantationId(plantationId);

    return harvests;
  }
}
