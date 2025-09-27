import { PasswordResetCode } from '@/domain/entities/PasswordResetToken';

export interface IPasswordResetTokenRepository {
  create(code: PasswordResetCode): Promise<PasswordResetCode>;
  findByCode(code: string): Promise<PasswordResetCode | null>;
  findByUserId(userId: string): Promise<PasswordResetCode[]>;
  markAsUsed(codeId: string): Promise<void>;
  deleteExpired(): Promise<void>;
  deleteByUserId(userId: string): Promise<void>;
}
