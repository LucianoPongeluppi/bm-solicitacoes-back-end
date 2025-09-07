import { Citizen } from '@/domain/entities/Citizen';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';

export class FindAllCitizen {
  constructor(
    private citizenRepository: ICitizenRepository,
  ) {}

  async execute(): Promise<Citizen[]> {
    return this.citizenRepository.findAll();
  }
}

