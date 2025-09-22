import { Site } from '@/domain/entities/Site';

export interface FindAllSitesParams {
  userId?: string;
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
