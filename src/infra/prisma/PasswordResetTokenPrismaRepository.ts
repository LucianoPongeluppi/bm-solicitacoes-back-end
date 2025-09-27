import { PrismaClient } from '@prisma/client';
import { PasswordResetCode } from '@/domain/entities/PasswordResetToken';
import { IPasswordResetTokenRepository } from '@/domain/repositories/IPasswordResetTokenRepository';

export class PasswordResetTokenPrismaRepository implements IPasswordResetTokenRepository {
  constructor(private prisma: PrismaClient) {}

  async create(code: PasswordResetCode): Promise<PasswordResetCode> {
    const passwordResetToken = await this.prisma.passwordResetToken.create({
      data: {
        token: code.code,
        userId: code.userId,
        expiresAt: code.expiresAt,
        isUsed: code.isUsed,
        createdAt: code.createdAt,
        updatedAt: code.updatedAt
      }
    });

    return new PasswordResetCode(
      passwordResetToken.id,
      passwordResetToken.token,
      passwordResetToken.userId,
      passwordResetToken.expiresAt,
      passwordResetToken.isUsed,
      passwordResetToken.createdAt,
      passwordResetToken.updatedAt
    );
  }

  async findByCode(code: string): Promise<PasswordResetCode | null> {
    const passwordResetToken = await this.prisma.passwordResetToken.findUnique({
      where: { token: code }
    });

    if (!passwordResetToken) {
      return null;
    }

    return new PasswordResetCode(
      passwordResetToken.id,
      passwordResetToken.token,
      passwordResetToken.userId,
      passwordResetToken.expiresAt,
      passwordResetToken.isUsed,
      passwordResetToken.createdAt,
      passwordResetToken.updatedAt
    );
  }

  async findByUserId(userId: string): Promise<PasswordResetCode[]> {
    const passwordResetTokens = await this.prisma.passwordResetToken.findMany({
      where: { userId }
    });

    return passwordResetTokens.map(
      token =>
        new PasswordResetCode(
          token.id,
          token.token,
          token.userId,
          token.expiresAt,
          token.isUsed,
          token.createdAt,
          token.updatedAt
        )
    );
  }

  async markAsUsed(codeId: string): Promise<void> {
    await this.prisma.passwordResetToken.update({
      where: { id: codeId },
      data: { isUsed: true, updatedAt: new Date() }
    });
  }

  async deleteExpired(): Promise<void> {
    const now = new Date();
    await this.prisma.passwordResetToken.deleteMany({
      where: {
        OR: [{ expiresAt: { lt: now } }, { isUsed: true }]
      }
    });
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.prisma.passwordResetToken.deleteMany({
      where: { userId }
    });
  }
}
