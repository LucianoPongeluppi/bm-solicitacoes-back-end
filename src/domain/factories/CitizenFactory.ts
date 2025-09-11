import { v4 as uuid } from 'uuid';
import { Citizen } from '@/domain/entities/Citizen';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';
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
      number: number;
      complement?: string | null;
    };
    userId: string;
  }): Citizen {
    const citizen = new Citizen({
      id: uuid(),
      name: data.name,
      cpf: new Cpf(data.cpf),
      phone: new Phone(data.phone),
      address: AddressFactory.create(data.address),
      userId: data.userId
    });

    return citizen;
  }
}
