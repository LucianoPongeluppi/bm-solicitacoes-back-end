import jwt from 'jsonwebtoken';

import { IUserRepository } from '@/domain/repositories/IUserRepository';

import { User } from '@/domain/entities/User';

interface JwtPayload {
    userId: string;
    email: string;
    iat: number;
    exp: number;
}

import { AppError } from '@/shared/error/AppError';

export class RefreshToken {
  constructor(private userRepository: IUserRepository) { }
  async execute(token: string): Promise<{ token: string; user: User }> {
    try {
      const decoded = jwt.verify(
        token,

        process.env.JWT_SECRET || 'secret',

      ) as JwtPayload;



      const user = await this.userRepository.findById(decoded.userId);



      if (!user) {

        throw new AppError('Usuário não encontrado', 404);

      }



      const newToken = jwt.sign(

        { userId: user.id, email: user.email.getValue() },

        process.env.JWT_SECRET || 'secret',

        { expiresIn: '1h' },

      );



      return { token: newToken, user };

    } catch (error) {

      throw new AppError('Token inválido ou expirado', 401);

    }

  }

}