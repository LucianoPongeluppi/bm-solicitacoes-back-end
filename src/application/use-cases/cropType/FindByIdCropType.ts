import { CropType } from '@/domain/entities/CropType';
import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByIdCropType {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(id: string): Promise<CropType> {
    const cropType = await this.cropTypeRepository.findById(id);
    if (!cropType) {
      throw new AppError('Tipo de cultura não encontrada', 404);
    }

    return cropType;
  }
}
