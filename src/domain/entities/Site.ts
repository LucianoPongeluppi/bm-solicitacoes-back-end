import { Address } from './Address';
import { Citizen } from './Citizen';

type SiteProps = {
  id?: string | null;
  citizenId: string;
  name: string;
  areaInSquareMt: number;
  latitude: number;
  longitude: number;
  workers: number;
  address?: Address;
  citizen?: Citizen;
};

export class Site {
  public readonly id: string | null;
  public readonly citizenId: string;
  public readonly name: string;
  public readonly areaInSquareMt: number;
  public readonly latitude: number;
  public readonly longitude: number;
  public readonly workers: number;
  public readonly address?: Address;
  public readonly citizen?: Citizen;

  constructor(props: SiteProps) {
    this.id = props.id ?? null;
    this.citizenId = props.citizenId;
    this.name = props.name;
    this.areaInSquareMt = props.areaInSquareMt;
    this.latitude = props.latitude;
    this.longitude = props.longitude;
    this.workers = props.workers;
    this.address = props.address;
    this.citizen = props.citizen;
  }
}
