
import { AuditLog } from '@/domain/entities/AuditLog';
import { IAuditLogRepository } from '@/domain/repositories/IAuditLogRepository';

import { prisma } from '@/config/prisma';

export class AuditLogPrismaRepository implements IAuditLogRepository {

  async create(log: AuditLog): Promise<void> {
    await prisma.auditLog.create({
      data: {
        id: log.id,
        action: log.action,
        timestamp: log.timestamp,
        userId: log.userId,
      },
    });
  }

  async findByUser(userId: string): Promise<AuditLog[]> {
    const result = await prisma.auditLog.findMany({
      where: { userId },
    });

    return result.map(
      (log) => new AuditLog(log.id, log.action, log.timestamp, log.userId),
    );
  }
}
