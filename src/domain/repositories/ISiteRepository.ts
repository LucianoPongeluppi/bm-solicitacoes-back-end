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

export interface SiteStatsParams {
  startDate?: Date;
  endDate?: Date;
  cropTypeIds?: string[];
}

export interface ISiteRepository {
  create(site: Site): Promise<Site>;
  findById(id: string): Promise<Site | null>;
  findByCitizenId(citizenId: string): Promise<Site[]>;
  findAll(params?: FindAllSitesParams): Promise<Site[]>;
  update(id: string, site: Site): Promise<Site>;
  delete(id: string): Promise<void>;
  getTotalWorkers(params?: SiteStatsParams): Promise<number>;
  getTotalSiteArea(params?: SiteStatsParams): Promise<number>;
}
