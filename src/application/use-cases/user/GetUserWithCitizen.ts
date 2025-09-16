import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { AppError } from '@/shared/error/AppError';

export type GetUserWithCitizenResponse = {
  user: User;
  citizen: Citizen | null;
};

export class GetUserWithCitizen {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository
  ) {}

  async execute(userId: string): Promise<GetUserWithCitizenResponse> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new AppError('Usuário não encontrado');
    }

    const citizen = await this.citizenRepository.findByUserId(userId);

    return {
      user,
      citizen
    };
  }
}
