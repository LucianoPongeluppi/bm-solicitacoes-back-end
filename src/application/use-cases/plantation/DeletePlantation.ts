import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';
import { AppError } from '@/shared/error/AppError';

export class DeletePlantation {
  constructor(private plantationRepository: IPlantationRepository) {}

  async execute(id: string): Promise<void> {
    const plantation = await this.plantationRepository.findById(id);

    if (!plantation) {
      throw new AppError('Plantação não encontrada', 404);
    }

    await this.plantationRepository.delete(id);
  }
}
