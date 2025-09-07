import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { CitizenFactory } from '@/domain/factories/CitizenFactory';
import { UserFactory } from '@/domain/factories/UserFactory';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';

export class CitizenRegistrationService {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository,
    private hasher: PasswordHasher
  ) {}

  async registerNewCitizen(
    userData: { email: string; password: string },
    citizenData: { name: string; cpf: string; phone: string; address: any }
  ): Promise<{ user: User; citizen: Citizen }> {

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

    console.log('Created citizen entity:', citizen);
    
    const savedCitizen = await this.citizenRepository.create(citizen);
    
    return { user: savedUser, citizen: savedCitizen };
  }
}
