import { ITermRepository } from '@/domain/repositories/ITermRepository';

export class DeleteTerm {
  constructor(private termRepository: ITermRepository) {}

  async execute(id: string): Promise<void> {
    await this.termRepository.delete(id);
  }
}
