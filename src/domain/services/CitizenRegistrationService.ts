import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { CitizenFactory } from '@/domain/factories/CitizenFactory';
import { UserFactory } from '@/domain/factories/UserFactory';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { Address } from '@/domain/entities/Address';
import { AppError } from '@/shared/error/AppError';

export class CitizenRegistrationService {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository,
    private hasher: PasswordHasher
  ) {}

  async registerNewCitizen(
    userData: { email: string; password: string },
    citizenData: { name: string; cpf: string; phone: string; address: Address }
  ): Promise<{ user: User; citizen: Citizen }> {

    const existingUser = await this.userRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new AppError('E-mail já está cadastrado');
    }

    const user = await UserFactory.createWithHashedPassword(
      userData.email,
      userData.password,
      this.hasher
    );

    const savedUser = await this.userRepository.create(user);

    const citizen = CitizenFactory.create({
      ...citizenData,
      userId: savedUser.id
    });

    const savedCitizen = await this.citizenRepository.create(citizen);

    return { user: savedUser, citizen: savedCitizen };
  }
}
