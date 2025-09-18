import { Term } from '@/domain/entities/Term';
import { ITermRepository } from '@/domain/repositories/ITermRepository';

export class FindByTypeTerm {
  constructor(private termRepository: ITermRepository) {}

  async execute(type: string): Promise<Term | null> {
    const term = await this.termRepository.findByType(type);

    return term;
  }
}
