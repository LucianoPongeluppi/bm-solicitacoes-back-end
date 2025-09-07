import { randomUUID } from 'crypto';

import { IAuditLogRepository } from '@/domain/repositories/IAuditLogRepository';
import { AuditLog } from '@/domain/entities/AuditLog';

export class AuditService {
  constructor(private auditRepo: IAuditLogRepository) {}

  async logAction(userId: string, action: string): Promise<void> {
    const log = new AuditLog(randomUUID(), action, new Date(), userId);
    await this.auditRepo.create(log);
  }
}