import { Harvest } from '@/domain/entities/Harvest';

export interface IHarvestRepository {
  create(harvest: Harvest): Promise<Harvest>;
  findAll(): Promise<Harvest[]>;
  findById(id: string): Promise<Harvest | null>;
  findByPlantationId(plantationId: string): Promise<Harvest[]>;
  update(id: string, harvest: Harvest): Promise<Harvest>;
  delete(id: string): Promise<void>;
}
