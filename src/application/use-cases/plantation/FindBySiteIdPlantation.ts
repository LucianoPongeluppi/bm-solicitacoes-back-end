import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';

export class FindBySiteIdPlantation {
  constructor(private plantationRepository: IPlantationRepository) {}

  async execute(siteId: string) {
    return this.plantationRepository.findBySiteId(siteId);
  }
}
