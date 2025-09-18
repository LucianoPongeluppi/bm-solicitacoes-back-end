import { Term } from '../entities/Term';
import { TermType } from '../enums/TermType';

export class TermFactory {
  static create(data: {
    id?: string;
    content: string;
    termType: TermType;
    version: number;
  }): Term {

    return new Term({
      id: data.id,
      content: data.content,
      type: data.termType,
      version: data.version,
    });
  }
}
