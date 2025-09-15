import { randomBytes, randomUUID } from 'crypto';
import { RefreshToken } from '@/domain/entities/RefreshToken';
import { IRefreshTokenRepository } from '@/domain/repositories/IRefreshTokenRepository';
import { AppError } from '@/shared/error/AppError';

export class RefreshTokenService {
  constructor(private refreshTokenRepository: IRefreshTokenRepository) {}

  async generateRefreshToken(userId: string): Promise<RefreshToken> {
    await this.refreshTokenRepository.revokeAllByUserId(userId);

    const token = randomBytes(64).toString('hex');
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    const refreshToken = new RefreshToken(
      randomUUID(), // Gera um UUID válido
      token,
      userId,
      expiresAt,
      false,
      new Date(),
      new Date()
    );

    return await this.refreshTokenRepository.create(refreshToken);
  }

  async validateRefreshToken(token: string): Promise<RefreshToken> {
    const refreshToken = await this.refreshTokenRepository.findByToken(token);

    if (!refreshToken) {
      throw new AppError('Token de refresh inválido', 401);
    }

    if (refreshToken.isRevoked) {
      throw new AppError('Token de refresh foi revogado', 401);
    }

    if (refreshToken.expiresAt < new Date()) {
      throw new AppError('Token de refresh expirado', 401);
    }

    return refreshToken;
  }

  async revokeRefreshToken(token: string): Promise<void> {
    const refreshToken = await this.refreshTokenRepository.findByToken(token);

    if (refreshToken) {
      await this.refreshTokenRepository.revoke(refreshToken.id);
    }
  }

  async revokeAllUserTokens(userId: string): Promise<void> {
    await this.refreshTokenRepository.revokeAllByUserId(userId);
  }

  async cleanupExpiredTokens(): Promise<void> {
    await this.refreshTokenRepository.deleteExpired();
  }
}
