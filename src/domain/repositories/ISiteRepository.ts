import { Site } from '@/domain/entities/Site';

type Range = { min: number; max: number };

export interface FindAllSitesParams {
  userId?: string;
  workers?: number | Range;
  areaInSquareMt?: number | Range;
  cropTypeIds?: string[];
  requestTypeIds?: string[];
  startDate?: Date;
  endDate?: Date;
}

export interface ISiteRepository {
  create(site: Site): Promise<Site>;
  findById(id: string): Promise<Site | null>;
  findByCitizenId(citizenId: string): Promise<Site[]>;
  findAll(params?: FindAllSitesParams): Promise<Site[]>;
  update(id: string, site: Site): Promise<Site>;
  delete(id: string): Promise<void>;
}
