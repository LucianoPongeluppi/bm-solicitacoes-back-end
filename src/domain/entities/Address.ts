type CitizenProps = {
  id?: string | null;
  zipCode: string;
  state: string;
  city: string;
  district: string;
  street: string;
  number: number | null;
  complement?: string | null;
};

export class Address {
  public readonly id?: string | null;
  public readonly zipCode: string;
  public readonly state: string;
  public readonly city: string;
  public readonly district: string;
  public readonly street: string;
  public readonly number: number | null;
  public readonly complement?: string | null;

  constructor(props: CitizenProps) {
    this.id = props.id ?? null;
    this.zipCode = props.zipCode;
    this.state = props.state;
    this.city = props.city;
    this.district = props.district;
    this.street = props.street;
    this.number = props.number;
    this.complement = props.complement;
  }
}
