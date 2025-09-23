export type CreateCategoryDTO = {
  name: string;
};

export type UpdateCategoryDTO = Partial<CreateCategoryDTO & { isActive: boolean }>;
