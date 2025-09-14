import { Plantation } from '@/domain/entities/Plantation';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';

export class FindAllPlantations {
  constructor(private plantationRepository: IPlantationRepository) {}

  async execute(): Promise<Plantation[]> {
    return await this.plantationRepository.findAll();
  }
}
