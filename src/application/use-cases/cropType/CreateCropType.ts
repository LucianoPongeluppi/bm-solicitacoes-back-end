import { CreateCropTypeDTO } from '@/application/dtos/CropTypeDTO';
import { CropType } from '@/domain/entities/CropType';
import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';

export class CreateCropType {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(data: CreateCropTypeDTO): Promise<CropType> {
    const cropType = new CropType({
      name: data.name,
      description: data.description,
      colorHexadecimal: data.colorHexadecimal,
      isActive: true
    });

    return await this.cropTypeRepository.create(cropType);
  }
}
