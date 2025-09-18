import { UpsertTermDTO } from '@/application/dtos/TermDTO';
import { Term } from '@/domain/entities/Term';
import { ITermRepository } from '@/domain/repositories/ITermRepository';

export class UpsertTerm {
  constructor(private termRepository: ITermRepository) {}

  async execute(data: UpsertTermDTO): Promise<Term> {
    const term = new Term({
      id: data.id,
      content: data.content,
      type: data.termType,
      version: data.version,
    });

    await this.termRepository.upsert(term);

    return term;
  }
}
