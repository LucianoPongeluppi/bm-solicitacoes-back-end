import { CropType } from '@/domain/entities/CropType';

export class CropTypeFactory {
  static create(data: {
    id?: string;
    name: string;
    description?: string;
    colorHexadecimal: string;
    isActive?: boolean;
  }): CropType {

    return new CropType({
      id: data.id,
      name: data.name,
      description: data.description,
      colorHexadecimal: data.colorHexadecimal,
      isActive: data.isActive ?? true,
    });
  }
}
