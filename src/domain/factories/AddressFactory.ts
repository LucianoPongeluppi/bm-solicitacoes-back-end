import { v4 as uuid } from "uuid";

import { Address } from "@/domain/entities/Address";

export class AddressFactory {
  static create(data: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number;
    complement?: string | null;
  }): Address {
    return new Address(
      uuid(),
      data.zipCode,
      data.state,
      data.city,
      data.district,
      data.street,
      data.number,
      data.complement || null
    );
  }
}
