import { PrismaClient } from '@prisma/client';
import { RefreshToken } from '@/domain/entities/RefreshToken';
import { IRefreshTokenRepository } from '@/domain/repositories/IRefreshTokenRepository';

export class RefreshTokenPrismaRepository implements IRefreshTokenRepository {
  constructor(private prisma: PrismaClient) {}

  async create(token: RefreshToken): Promise<RefreshToken> {
    const refreshToken = await this.prisma.refreshToken.create({
      data: {
        id: token.id,
        token: token.token,
        userId: token.userId,
        expiresAt: token.expiresAt,
        isRevoked: token.isRevoked,
        createdAt: token.createdAt,
        updatedAt: token.updatedAt
      }
    });

    return new RefreshToken(
      refreshToken.id,
      refreshToken.token,
      refreshToken.userId,
      refreshToken.expiresAt,
      refreshToken.isRevoked,
      refreshToken.createdAt,
      refreshToken.updatedAt
    );
  }

  async findByToken(token: string): Promise<RefreshToken | null> {
    const refreshToken = await this.prisma.refreshToken.findUnique({
      where: { token }
    });

    if (!refreshToken) {
      return null;
    }

    return new RefreshToken(
      refreshToken.id,
      refreshToken.token,
      refreshToken.userId,
      refreshToken.expiresAt,
      refreshToken.isRevoked,
      refreshToken.createdAt,
      refreshToken.updatedAt
    );
  }

  async findByUserId(userId: string): Promise<RefreshToken[]> {
    const refreshTokens = await this.prisma.refreshToken.findMany({
      where: { userId }
    });

    return refreshTokens.map(
      token =>
        new RefreshToken(
          token.id,
          token.token,
          token.userId,
          token.expiresAt,
          token.isRevoked,
          token.createdAt,
          token.updatedAt
        )
    );
  }

  async revoke(tokenId: string): Promise<void> {
    await this.prisma.refreshToken.update({
      where: { id: tokenId },
      data: { isRevoked: true }
    });
  }

  async revokeAllByUserId(userId: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { userId },
      data: { isRevoked: true }
    });
  }

  async deleteExpired(): Promise<void> {
    await this.prisma.refreshToken.deleteMany({
      where: {
        OR: [
          { expiresAt: { lt: new Date() } },
          { isRevoked: true }
        ]
      }
    });
  }
}
