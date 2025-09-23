export type CreateCropTypeDTO = {
  name: string;
  description?: string;
};

export type UpdateCropTypeDTO = Partial<CreateCropTypeDTO & { isActive: boolean }>;
