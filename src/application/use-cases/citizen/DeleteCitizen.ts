import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';

export class DeleteCitizen {
  constructor(
    private citizenRepository: ICitizenRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const citizen = await this.citizenRepository.findById(id);

    if (!citizen) {
      throw new Error('Cidadão não encontrado');
    }

    await this.citizenRepository.delete(id);
  }
}

