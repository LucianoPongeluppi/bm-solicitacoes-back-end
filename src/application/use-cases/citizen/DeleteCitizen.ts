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

    await this.citizenRepository.delete(id);
  }
}
