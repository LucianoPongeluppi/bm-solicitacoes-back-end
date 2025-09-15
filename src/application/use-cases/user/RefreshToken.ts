import jwt from 'jsonwebtoken';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { RefreshTokenService } from '@/application/services/RefreshTokenService';
import { env } from '@/config/env';
import { AppError } from '@/shared/error/AppError';
import { UserType } from '@/domain/enums/UserType';

interface RefreshTokenInput {
  refreshToken: string;
}

interface UserResponse {
  id: string;
  email: string;
  userType: UserType;
}

export class RefreshToken {
  constructor(
    private userRepository: IUserRepository,
    private refreshTokenService: RefreshTokenService
  ) {}

  async execute({ refreshToken }: RefreshTokenInput): Promise<{ token: string; refreshToken: string; user: UserResponse }> {
    try {
      // Validate refresh token
      const validRefreshToken = await this.refreshTokenService.validateRefreshToken(refreshToken);

      // Get user
      const user = await this.userRepository.findById(validRefreshToken.userId);

      if (!user) {
        throw new AppError('Usuário não encontrado', 404);
      }

      const newToken = jwt.sign(
        {
          userId: user.id,
          email: user.email.getValue(),
          userType: user.userType
        },
        env.JWT_SECRET,
        { expiresIn: '1h' }
      );

      if (!user.id) {
        throw new AppError('Usuário sem ID válido');
      }

      const newRefreshToken = await this.refreshTokenService.generateRefreshToken(user.id);

      return {
        token: newToken,
        refreshToken: newRefreshToken.token,
        user: {
          id: user.id,
          email: user.email.getValue(),
          userType: user.userType
        }
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Token inválido', 401);
    }
  }
}
