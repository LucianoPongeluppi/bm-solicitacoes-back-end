import { Address } from '@/domain/entities/Address';

export class AddressFactory {
  static create(data: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number | null;
    complement?: string | null;
  }): Address {
    return new Address(data);
  }
}
