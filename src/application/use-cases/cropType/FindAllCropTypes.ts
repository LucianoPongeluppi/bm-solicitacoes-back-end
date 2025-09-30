import { CropType } from '@/domain/entities/CropType';
import { ICropTypeRepository, FindAllCropTypesParams } from '@/domain/repositories/ICropTypeRepository';

export class FindAllCropTypes {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(params?: FindAllCropTypesParams): Promise<CropType[]> {
    return await this.cropTypeRepository.findAll(params);
  }
}
