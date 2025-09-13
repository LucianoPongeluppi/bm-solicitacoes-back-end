import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { AppError } from '@/shared/error/AppError';

export class DeleteSite {
  constructor(private siteRepository: ISiteRepository) {}

  async execute(id: string): Promise<void> {
    const site = await this.siteRepository.findById(id);
    if (!site) {
      throw new AppError('Sítio não encontrado', 404);
    }

    await this.siteRepository.delete(id);
  }
}
