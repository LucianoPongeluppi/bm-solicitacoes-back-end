import { User } from '@/domain/entities/User';

export interface IUserRepository {
  create(user: User): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findByCpf(cpf: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  findByIdIncludingDeleted(id: string): Promise<User | null>;
  findAllActive(): Promise<User[]>;
  changePassword(id: string, newPassword: string): Promise<User>;
  softDelete(id: string): Promise<void>;
  restore(id: string): Promise<void>;
}
