import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { CitizenFactory } from '@/domain/factories/CitizenFactory';
import { UserFactory } from '@/domain/factories/UserFactory';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { Address } from '@/domain/entities/Address';
import { AppError } from '@/shared/error/AppError';
import { UserType } from '../enums/UserType';

export class CitizenRegistrationService {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository,
    private hasher: PasswordHasher
  ) {}

  async registerNewCitizen(
    userData: { email: string; password: string; userType: string },
    citizenData: { name: string; cpf: string; phone: string; address: Address }
  ): Promise<{ user: User; citizen: Citizen }> {

    const existingUser = await this.userRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new AppError('E-mail já está cadastrado');
    }

    const existingCpf = await this.userRepository.findByCpf(citizenData.cpf);
    if (existingCpf) {
      throw new AppError('CPF já cadastrado');
    }

    const user = await UserFactory.createWithHashedPassword(
      userData.email,
      userData.password,
      UserType.CITIZEN,
      this.hasher
    );

    const savedUser = await this.userRepository.create(user);

    if (!savedUser.id) {
      throw new AppError('Erro ao criar usuário');
    }

    const citizen = CitizenFactory.create({
      ...citizenData,
      userId: savedUser.id
    });

    const savedCitizen = await this.citizenRepository.create(citizen);

    return { user: savedUser, citizen: savedCitizen };
  }
}
