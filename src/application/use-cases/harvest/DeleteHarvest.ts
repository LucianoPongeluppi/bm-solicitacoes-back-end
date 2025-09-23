import { IHarvestRepository } from '@/domain/repositories/IHarvestRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteHarvest {
  constructor(private harvestRepository: IHarvestRepository) {}

  async execute(id: string): Promise<void> {
    const harvest = await this.harvestRepository.findById(id);

    if (!harvest) {
      throw new AppError('Colheita não encontrada', 404);
    }

    await this.harvestRepository.delete(id);
  }
}
