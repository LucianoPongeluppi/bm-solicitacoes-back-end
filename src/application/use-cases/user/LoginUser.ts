import jwt from 'jsonwebtoken';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { RefreshTokenService } from '@/application/services/RefreshTokenService';
import { AppError } from '@/shared/error/AppError';

export class LoginUser {
  constructor(
    private userRepository: IUserRepository,
    private hasher: PasswordHasher,
    private refreshTokenService: RefreshTokenService
  ) {}

  async execute(data: { email: string; password: string }) {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      console.log(new AppError('E-mail e/ou senha inválidos', 401));
      throw new AppError('E-mail e/ou senha inválidos');
    }

    const isValid = await this.hasher.compare(data.password, user.password.getValue());

    if (!isValid) {
      throw new AppError('E-mail e/ou senha inválidos');
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email.getValue(),
        userType: user.userType
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1h' }
    );

    if (!user.id) {
      throw new AppError('Usuário sem ID válido');
    }

    const refreshToken = await this.refreshTokenService.generateRefreshToken(user.id);

    return {
      token,
      refreshToken: refreshToken.token,
      user: {
        id: user.id,
        email: user.email.getValue(),
        userType: user.userType
      }
    };
  }
}
