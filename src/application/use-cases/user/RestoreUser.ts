import { IUserRepository } from '@/domain/repositories/IUserRepository';

export class RestoreUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<void> {
    const user = await this.userRepository.findByIdIncludingDeleted(userId);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if (!user.isDeleted()) {
      throw new Error('Usuário não está deletado');
    }

    await this.userRepository.restore(userId);
  }
}
