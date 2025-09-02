import { v4 as uuid } from "uuid";
import bcrypt from "bcrypt";

import { User } from "@/domain/entities/User";
import { Citizen } from "@/domain/entities/Citizen";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";
import { Email } from "@/domain/value-objects/Email";
import { Password } from "@/domain/value-objects/Password";
import { Cpf } from "@/domain/value-objects/Cpf";
import { Phone } from "@/domain/value-objects/Phone";
import { Address } from "@/domain/entities/Address";

type CreateCitizenDTO = {
  email: string;
  password: string;
  name: string;
  cpf: string;
  phone: string;
  userId: string;
  address: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number;
    complement?: string | null;
  };
};

export class CreateCitizen {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository
  ) {}

  async execute(data: CreateCitizenDTO): Promise<Citizen> {
    const emailVO = new Email(data.email);
    const passwordVO = new Password(await bcrypt.hash(data.password, 10));
    const cpfVO = new Cpf(data.cpf);
    const phoneVO = new Phone(data.phone);

    const user = new User(uuid(), emailVO, passwordVO, new Date(), new Date());

    const savedUser = await this.userRepository.create(user);

    const citizen = new Citizen(
      uuid(), 
      data.name, 
      cpfVO, 
      phoneVO,
      new Address(
        uuid(),
        data.address.zipCode,
        data.address.state,
        data.address.city,
        data.address.district,
        data.address.street,
        data.address.number,
        data.address.complement || null
      ),
      savedUser.id,
    );

    return this.citizenRepository.create(citizen);
  }
}

