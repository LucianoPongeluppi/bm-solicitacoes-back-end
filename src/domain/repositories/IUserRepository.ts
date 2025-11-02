import { User } from '@/domain/entities/User';

export interface IUserRepository {
  create(user: User): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findByEmailIncludingDeleted(email: string): Promise<User | null>;
  findByCpf(cpf: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  findByIdIncludingDeleted(id: string): Promise<User | null>;
  findAllActive(): Promise<User[]>;
  changePassword(id: string, newPassword: string): Promise<User>;
  softDelete(id: string): Promise<void>;
  restore(id: string): Promise<void>;
  restoreAndUpdateCitizen(id: string, citizenData: { name: string; cpf: string; phone: string }, addressData?: { zipCode: string; street: string; number?: number | null; complement?: string; district: string; city: string; state: string }): Promise<void>;
}
