import { randomUUID } from 'crypto';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { IPasswordResetTokenRepository } from '@/domain/repositories/IPasswordResetTokenRepository';
import { EmailService } from '@/application/services/EmailService';
import { PasswordResetCode } from '@/domain/entities/PasswordResetToken';
import { ForgotPasswordDTO } from '@/application/dtos/PasswordResetDTO';
import { AppError } from '@/shared/error/AppError';

export class ForgotPasswordUseCase {
  constructor(
    private userRepository: IUserRepository,
    private passwordResetCodeRepository: IPasswordResetTokenRepository,
    private emailService: EmailService
  ) {}

  async execute(data: ForgotPasswordDTO): Promise<void> {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      return;
    }

    if (!user.id) {
      throw new AppError('Usuário sem ID válido');
    }

    await this.passwordResetCodeRepository.deleteByUserId(user.id);

    const resetCode = this.generateSixDigitCode();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);

    const passwordResetCode = new PasswordResetCode(
      randomUUID(),
      resetCode,
      user.id,
      expiresAt,
      false,
      new Date(),
      new Date()
    );

    await this.passwordResetCodeRepository.create(passwordResetCode);

    try {
      await this.emailService.sendPasswordResetCode(
        data.email,
        resetCode,
        user.email.getValue()
      );
    } catch (error) {
      await this.passwordResetCodeRepository.deleteByUserId(user.id);
      throw new AppError('Erro ao enviar email com código de recuperação');
    }
  }

  private generateSixDigitCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}
