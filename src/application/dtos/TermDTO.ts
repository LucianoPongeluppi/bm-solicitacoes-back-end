import { TermType } from '@/domain/enums/TermType';

export type UpsertTermDTO = {
  id?: string;
  content: string;
  termType: TermType;
  version: number;
};
