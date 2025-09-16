import { Citizen } from '@/domain/entities/Citizen';

export interface ICitizenRepository {
  create: (citizen: Citizen) => Promise<Citizen>;
  findAll: () => Promise<Citizen[]>;
  findById: (id: string) => Promise<Citizen | null>;
  findByUserId: (userId: string) => Promise<Citizen | null>;
  update: (id: string, data: Partial<Citizen>) => Promise<Citizen>;
  delete: (id: string) => Promise<void>;
}
