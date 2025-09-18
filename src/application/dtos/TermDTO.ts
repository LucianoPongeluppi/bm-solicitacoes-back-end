import { TermType } from '@/domain/enums/TermType';

export type UpsertTermDTO = {
  id?: string;
  content: string;
  type: TermType;
  version: number;
};
