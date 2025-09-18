import { TermType } from '../enums/TermType';

type TermProps = {
  id?: string | null;
  content: string;
  type: TermType;
  version: number;
};

export class Term {
  public readonly id: string | null;
  public readonly content: string;
  public readonly type: TermType;
  public readonly version: number;

  constructor(props: TermProps) {
    this.id = props.id ?? null;
    this.content = props.content;
    this.type = props.type;
    this.version = props.version;
  }
}
