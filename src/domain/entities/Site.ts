import { Address } from './Address';

type SiteProps = {
  citizenId: string;
  name: string;
  area: number;
  workers: number;
  address: Address;
};

export class Site {
  public readonly citizenId: string;
  public readonly name: string;
  public readonly area: number;
  public readonly workers: number;
  public readonly address: Address;

  constructor(props: SiteProps) {
    this.citizenId = props.citizenId;
    this.name = props.name;
    this.area = props.area;
    this.workers = props.workers;
    this.address = props.address;
  }
}
