import { Plantation } from '@/domain/entities/Plantation';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';

export class FindByIdPlantation {
  constructor(private plantationRepository: IPlantationRepository) {}

  async execute(id: string): Promise<Plantation> {
    const plantation = await this.plantationRepository.findById(id);

    if (!plantation) {
      throw new Error('Plantação não encontrada');
    }

    return plantation;
  }
}
