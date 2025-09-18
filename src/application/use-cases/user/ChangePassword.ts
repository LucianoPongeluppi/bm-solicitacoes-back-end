import { Password } from '@/domain/value-objects/Password';
import { User } from '@/domain/entities/User';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { AppError } from '@/shared/error/AppError';
import { ChangePasswordDTO } from '@/application/dtos/ChangePasswordDTO';

export class ChangePassword {
  constructor(
    private userRepository: IUserRepository,
    private hasher: PasswordHasher
  ) {}

  async execute(userId: string, data: ChangePasswordDTO): Promise<User> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    const isCurrentPasswordValid = await this.hasher.compare(
      data.currentPassword,
      user.password.getValue()
    );

    if (!isCurrentPasswordValid) {
      throw new AppError('Senha atual incorreta', 400);
    }

    const newPassword = new Password(data.newPassword);

    const hashedNewPassword = await this.hasher.hash(newPassword.getValue());

    return await this.userRepository.changePassword(userId, hashedNewPassword);
  }
}
