import jwt from 'jsonwebtoken';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { User } from '@/domain/entities/User';
import { env } from '@/config/env';
import { AppError } from '@/shared/error/AppError';

interface JwtPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

interface RefreshTokenInput {
  token: string;
}

export class RefreshToken {
  constructor(private userRepository: IUserRepository) {}

  async execute({ token }: RefreshTokenInput): Promise<{ token: string; user: User }> {
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

      if (decoded.exp * 1000 < Date.now()) {
        throw new AppError('Token expirado', 401);
      }

      const user = await this.userRepository.findById(decoded.userId);

      if (!user) {
        throw new AppError('Usuário não encontrado', 404);
      }

      const newToken = jwt.sign(
        {
          userId: user.id,
          email: user.email.getValue()
        },
        env.JWT_SECRET,
        { expiresIn: '1h' }
      );

      return { token: newToken, user };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Token inválido', 401);
    }
  }
}
