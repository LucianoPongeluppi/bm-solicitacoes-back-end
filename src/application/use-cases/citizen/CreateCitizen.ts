import { v4 as uuid } from "uuid";

import { User } from "@/domain/entities/User";
import { Citizen } from "@/domain/entities/Citizen";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";
import { Email } from "@/domain/value-objects/Email";
import { Password } from "@/domain/value-objects/Password";
import { Cpf } from "@/domain/value-objects/Cpf";
import { Phone } from "@/domain/value-objects/Phone";
import { Address } from "@/domain/entities/Address";
import { PasswordHasher } from "@/application/services/PasswordHasher";
import { CreateCitizenDTO } from "./CreateCitizenDTO";

export class CreateCitizen {
  constructor(
    private userRepository: IUserRepository,
    private citizenRepository: ICitizenRepository,
    private hasher: PasswordHasher
  ) {}

  async execute(data: CreateCitizenDTO): Promise<Citizen> {
    const emailVO = new Email(data.email);
    const rawPassword = new Password(data.password);
    
    const cpfVO = new Cpf(data.cpf);
    const phoneVO = new Phone(data.phone);

    const hash = await this.hasher.hash(rawPassword.getValue());
    const hashed = new Password(hash);

    const user = new User(uuid(), emailVO, hashed, new Date(), new Date());

    const savedUser = await this.userRepository.create(user);

    const citizen = new Citizen({
      name: data.name, 
      cpf: cpfVO, 
      phone: phoneVO,
      address: new Address(data.address),
      userId: savedUser.id,
    });

    return this.citizenRepository.create(citizen);
  }
}

