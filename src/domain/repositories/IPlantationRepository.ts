import { Plantation } from '../entities/Plantation';

export interface IPlantationRepository {
  create(plantation: Plantation): Promise<Plantation>;
  findById(id: string): Promise<Plantation | null>;
  findAll(): Promise<Plantation[]>;
  findBySiteId(siteId: string): Promise<Plantation[]>;
  findByCropTypeId(cropTypeId: string): Promise<Plantation[]>;
  update(id: string, plantation: Partial<Plantation>): Promise<Plantation>;
  delete(id: string): Promise<void>;
}
