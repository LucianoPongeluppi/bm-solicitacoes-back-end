import { CropType } from '@/domain/entities/CropType';
import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';

export class FindActiveCropTypes {
  constructor(private cropTypeRepository: ICropTypeRepository) {}

  async execute(): Promise<CropType[]> {
    return await this.cropTypeRepository.findActive();
  }
}
