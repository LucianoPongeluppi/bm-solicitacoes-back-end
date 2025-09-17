import { IUserRepository } from '@/domain/repositories/IUserRepository';

export class SoftDeleteUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<void> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if (user.isDeleted()) {
      throw new Error('Usuário já está deletado');
    }

    await this.userRepository.softDelete(userId);
  }
}
