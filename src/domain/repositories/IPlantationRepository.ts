import { Plantation } from '../entities/Plantation';
import { PlantationStatus } from '../enums/PlantationStatus';

export interface FindBySiteIdPlantationParams {
  siteId?: string;
  status?: PlantationStatus;
}

export interface IPlantationRepository {
  create(plantation: Plantation): Promise<Plantation>;
  findById(id: string): Promise<Plantation | null>;
  findAll(): Promise<Plantation[]>;
  findBySiteId(params: FindBySiteIdPlantationParams): Promise<Plantation[]>;
  findByCropTypeId(cropTypeId: string): Promise<Plantation[]>;
  update(id: string, plantation: Partial<Plantation>): Promise<Plantation>;
  delete(id: string): Promise<void>;
}
