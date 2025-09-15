import { Citizen } from '@/domain/entities/Citizen';
import { CitizenRegistrationService } from '@/domain/services/CitizenRegistrationService';
import { CreateCitizenDTO } from '@/application/dtos/CitizenDTO';
import { UserType } from '@/domain/enums/UserType';

export class CreateCitizen {
  constructor(
    private citizenRegistrationService: CitizenRegistrationService
  ) {}

  async execute(data: CreateCitizenDTO): Promise<Citizen> {
    const { citizen } = await this.citizenRegistrationService.registerNewCitizen(
      {
        email: data.email,
        password: data.password,
        userType: UserType.CITIZEN,
      },
      {
        name: data.name,
        cpf: data.cpf,
        phone: data.phone,
        address: data.address
      }
    );

    return citizen;
  }
}
