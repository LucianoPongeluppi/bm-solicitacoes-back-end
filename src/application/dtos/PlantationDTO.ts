import { PlantationStatus } from '@/domain/enums/PlantationStatus';

export type CreatePlantationDTO = {
  areaInSquareMt: number;
  plantedQuantity: number;
  plantedDate: Date;
  siteId: string;
  cropTypeId: string;
};

export type UpdatePlantationDTO = Partial<Omit<CreatePlantationDTO, 'siteId'>>;

export type PlantationResponseDTO = {
  id: string;
  areaInSquareMt: number;
  plantedQuantity: number;
  plantedDate: Date;
  status: PlantationStatus;
  siteId: string;
  cropType: {
    id: string;
    name: string;
    description: string | null;
  };
};

export type CreateCropTypeDTO = {
  name: string;
  description?: string;
};

export type UpdateCropTypeDTO = Partial<CreateCropTypeDTO> & {
  isActive?: boolean;
};

export type CropTypeResponseDTO = {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};
