import { CropType } from '@/domain/entities/CropType';

export interface ICropTypeRepository {
  create(cropType: CropType): Promise<CropType>;
  findAll(): Promise<CropType[]>;
  findById(id: string): Promise<CropType | null>;
  findActive(): Promise<CropType[]>;
  update(id: string, cropType: CropType): Promise<CropType>;
  delete(id: string): Promise<void>;
}
