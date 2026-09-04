import { Cpf } from '../value-objects/Cpf';
import { PhoneVO } from '../value-objects/Phone';
import { Address } from './Address';

type CitizenProps = {
  id?: string | null;
  name: string;
  cpf: Cpf;
  phone: PhoneVO;
  address: Address;
  isActive?: boolean;
  userId: string;
};

export class Citizen {
  public readonly id: string | null;
  public readonly name: string;
  public readonly cpf: Cpf;
  public readonly phone: PhoneVO;
  public readonly address: Address;
  public readonly userId: string;
  public readonly isActive: boolean;

  constructor(props: CitizenProps) {
    this.id = props.id ?? null;
    this.name = props.name;
    this.cpf = props.cpf;
    this.phone = props.phone;
    this.address = props.address;
    this.userId = props.userId;
    this.isActive = props.isActive ?? true;
  }
}
