import { UpdateCropTypeDTO } from '@/application/dtos/CropTypeDTO';
import { CropType } from '@/domain/entities/CropType';
import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';
import { AppError } from '@/shared/error/AppError';

export class UpdateCropType {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(id: string, data: UpdateCropTypeDTO): Promise<CropType> {
    const cropType = await this.cropTypeRepository.findById(id);
    if (!cropType) {
      throw new AppError('Tipo de cultura não encontrada', 404);
    }

    Object.assign(cropType, data);

    return await this.cropTypeRepository.update(id, cropType);
  }
}
