import { FindBySiteIdPlantationParams, IPlantationRepository } from '@/domain/repositories/IPlantationRepository';

export class FindBySiteIdPlantation {
  constructor(private plantationRepository: IPlantationRepository) {}

  async execute(params: FindBySiteIdPlantationParams) {
    return this.plantationRepository.findBySiteId(params);
  }
}
