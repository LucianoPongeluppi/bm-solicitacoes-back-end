export type CreateCropTypeDTO = {
  name: string;
  description?: string;
  colorHexadecimal: string;
};

export type UpdateCropTypeDTO = Partial<CreateCropTypeDTO & { isActive: boolean }>;
