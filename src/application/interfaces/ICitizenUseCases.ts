import { Citizen } from '@/domain/entities/Citizen';
import { CreateCitizenDTO } from '@/application/dtos/CitizenDTO';

export interface ICitizenUseCases {
  create(data: CreateCitizenDTO): Promise<Citizen>;
  findAll(): Promise<Citizen[]>;
  findById(id: string): Promise<Citizen>;
  update(id: string, data: Partial<Citizen>): Promise<Citizen>;
  delete(id: string): Promise<void>;
}
