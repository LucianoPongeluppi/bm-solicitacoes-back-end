import jwt from 'jsonwebtoken';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { AppError } from '@/shared/error/AppError';

export class LoginUser {
  constructor(
    private userRepository: IUserRepository,
    private hasher: PasswordHasher
  ) {}

  async execute(data: { email: string; password: string }) {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      throw new AppError('E-mail e/ou senha inválidos');
    }

    const isValid = await this.hasher.compare(data.password, user.password.getValue());

    if (!isValid) {
      throw new AppError('E-mail e/ou senha inválidos');
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email.getValue() },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1h' }
    );

    return { token, user };
  }
}
