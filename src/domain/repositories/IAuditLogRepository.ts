import { AuditLog } from '@/domain/entities/AuditLog';

export interface IAuditLogRepository {
  create(log: AuditLog): Promise<void>;
  findByUser(userId: string): Promise<AuditLog[]>;
}
