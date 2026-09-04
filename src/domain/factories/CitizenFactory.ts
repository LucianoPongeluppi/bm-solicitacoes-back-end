import { Citizen } from '@/domain/entities/Citizen';
import { Cpf } from '@/domain/value-objects/Cpf';
import { PhoneVO } from '@/domain/value-objects/Phone';
import { AddressFactory } from './AddressFactory';

export class CitizenFactory {
  static create(data: {
    name: string;
    cpf: string;
    phone: string;
    address: {
      zipCode: string;
      state: string;
      city: string;
      district: string;
      street: string;
      number: number | null;
      complement?: string | null;
    };
    userId: string;
  }): Citizen {
    const citizen = new Citizen({
      name: data.name,
      cpf: new Cpf(data.cpf),
      phone: new PhoneVO(data.phone),
      address: AddressFactory.create(data.address),
      userId: data.userId
    });

    return citizen;
  }
}
