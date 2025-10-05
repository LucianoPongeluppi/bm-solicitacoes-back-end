import { Plantation } from '../entities/Plantation';
import { PlantationStatus } from '../enums/PlantationStatus';

export interface FindBySiteIdPlantationParams {
  siteId?: string;
  status?: PlantationStatus;
}

export interface PlantationStatsParams {
  startDate?: Date;
  endDate?: Date;
  cropTypeIds?: string[];
}

export interface PlantationByCropTypeStats {
  cropTypeName: string;
  count: number;
}

export interface AreaByCropTypeStats {
  cropTypeName: string;
  area: number;
}

export interface IPlantationRepository {
  create(plantation: Plantation): Promise<Plantation>;
  findById(id: string): Promise<Plantation | null>;
  findAll(): Promise<Plantation[]>;
  findBySiteId(params: FindBySiteIdPlantationParams): Promise<Plantation[]>;
  findByCropTypeId(cropTypeId: string): Promise<Plantation[]>;
  update(id: string, plantation: Partial<Plantation>): Promise<Plantation>;
  delete(id: string): Promise<void>;
  getTotalPlantedArea(params?: PlantationStatsParams): Promise<number>;
  getPlantationsByCropType(params?: PlantationStatsParams): Promise<PlantationByCropTypeStats[]>;
  getAreaByCropType(params?: PlantationStatsParams): Promise<AreaByCropTypeStats[]>;
}
