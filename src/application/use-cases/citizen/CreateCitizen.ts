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

export class CreateCitizen {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository
  ) {}

  async execute(data: {
    email: string;
    password: string;
    name: string;
    cpf: string;
    phone: string;
  }): Promise<Citizen> {
    const emailVO = new Email(data.email);
    const passwordVO = new Password(await bcrypt.hash(data.password, 10));
    const cpfVO = new Cpf(data.cpf);
    const phoneVO = new Phone(data.phone);

    const user = new User(uuid(), emailVO, passwordVO, new Date(), new Date());

    const savedUser = await this.userRepository.create(user);

    const citizen = new Citizen(uuid(), data.name, cpfVO, phoneVO, savedUser.id);

    return this.citizenRepository.create(citizen);
  }
}

