import { Citizen } from '@/domain/entities/Citizen';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { AppError } from '@/shared/error/AppError';

export class FindByIdCitizen {
  constructor(
    private citizenRepository: ICitizenRepository,
  ) {}

  async execute(id: string): Promise<Citizen> {
    const citizen = await this.citizenRepository.findById(id);
    if (!citizen) {
      throw new AppError('Cidadão não encontrado');
    }

    return citizen;
  }
}
