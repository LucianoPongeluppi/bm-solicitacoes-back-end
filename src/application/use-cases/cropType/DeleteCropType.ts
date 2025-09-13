import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteCropType {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(id: string): Promise<void> {
    const cropType = await this.cropTypeRepository.findById(id);
    if (!cropType) {
      throw new AppError('Tipo de cultura não encontrada', 404);
    }

    await this.cropTypeRepository.delete(id);
  }
}
