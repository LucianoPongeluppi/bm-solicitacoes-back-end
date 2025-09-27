import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { IPasswordResetTokenRepository } from '@/domain/repositories/IPasswordResetTokenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { ResetPasswordDTO } from '@/application/dtos/PasswordResetDTO';
import { AppError } from '@/shared/error/AppError';

export class ResetPasswordUseCase {
  constructor(
    private userRepository: IUserRepository,
    private passwordResetCodeRepository: IPasswordResetTokenRepository,
    private passwordHasher: PasswordHasher
  ) {}

  async execute(data: ResetPasswordDTO): Promise<void> {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      throw new AppError('Email não encontrado', 404);
    }

    const passwordResetCode = await this.passwordResetCodeRepository.findByCode(data.code);

    if (!passwordResetCode) {
      throw new AppError('Código de recuperação inválido', 400);
    }

    if (passwordResetCode.isUsed) {
      throw new AppError('Código de recuperação já foi utilizado', 400);
    }

    if (passwordResetCode.expiresAt < new Date()) {
      throw new AppError('Código de recuperação expirado', 400);
    }

    if (passwordResetCode.userId !== user.id) {
      throw new AppError('Código de recuperação inválido para este usuário', 400);
    }

    const hashedPassword = await this.passwordHasher.hash(data.newPassword);

    await this.userRepository.changePassword(user.id!, hashedPassword);

    await this.passwordResetCodeRepository.markAsUsed(passwordResetCode.id);

    await this.passwordResetCodeRepository.deleteByUserId(user.id!);
  }
}
