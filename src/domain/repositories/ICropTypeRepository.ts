import { CropType } from '@/domain/entities/CropType';

export interface FindAllCropTypesParams {
  name?: string;
  orderBy?: 'name' | 'createdAt';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface ICropTypeRepository {
  create(cropType: CropType): Promise<CropType>;
  findAll(params?: FindAllCropTypesParams): Promise<CropType[]>;
  findById(id: string): Promise<CropType | null>;
  findActive(): Promise<CropType[]>;
  update(id: string, cropType: CropType): Promise<CropType>;
  delete(id: string): Promise<void>;
}
