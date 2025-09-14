export type CreatePlantationDTO = {
  areaInKm: number;
  plantedQuantityInKg: number;
  plantedDate: Date;
  harvestedQuantityInKg?: number;
  harvestedDate?: Date;
  siteId: string;
  cropTypeId: string;
};

export type UpdatePlantationDTO = Partial<Omit<CreatePlantationDTO, 'siteId'>>;

export type PlantationResponseDTO = {
  id: string;
  areaInKm: number;
  plantedQuantityInKg: number;
  plantedDate: Date;
  harvestedQuantityInKg: number | null;
  harvestedDate: Date | null;
  isActive: boolean;
  siteId: string;
  cropType: {
    id: string;
    name: string;
    description: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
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
