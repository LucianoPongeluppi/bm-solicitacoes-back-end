import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteCitizen {
  constructor(
    private citizenRepository: ICitizenRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const citizen = await this.citizenRepository.findById(id);

    if (!citizen) {
      throw new AppError('Cidadão não encontrado');
    }
    console.log(citizen);

    await this.citizenRepository.delete(id);
    console.log('fé');
  }
}
