export type CreateCategoryDTO = {
  name: string;
  color: string;
};

export type UpdateCategoryDTO = Partial<CreateCategoryDTO & { isActive: boolean }>;
