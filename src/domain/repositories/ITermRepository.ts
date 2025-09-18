import { Term } from '../entities/Term';

export interface ITermRepository {
  upsert(term: Term): Promise<Term>;
  findByType(type: string): Promise<Term | null>;
  delete(id: string): Promise<void>;
}
