export type CreateSiteDTO = {
  citizenId: string;
  name: string;
  areaInSquareMt: number;
  latitude: number;
  longitude: number;
  workers: number;
  address: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number;
    complement?: string | null;
  };
};

export type UpdateSiteDTO = Partial<CreateSiteDTO>;
