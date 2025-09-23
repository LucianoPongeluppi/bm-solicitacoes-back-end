import { CreateHarvestDTO } from '@/application/dtos/HarvestDTO';
import { Harvest } from '@/domain/entities/Harvest';
import { IHarvestRepository } from '@/domain/repositories/IHarvestRepository';

export class CreateHarvest {
  constructor(
      private harvestRepository: IHarvestRepository,
  ) {}

  async execute(data: CreateHarvestDTO): Promise<Harvest> {

    const harvest = new Harvest({
      plantationId: data.plantationId,
      quantityInKg: data.quantityInKg,
      harvestDate: data.harvestDate,
    });

    return await this.harvestRepository.create(harvest);
  }
}
