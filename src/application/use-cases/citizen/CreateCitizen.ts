import { v4 as uuid } from "uuid";
import bcrypt from "bcrypt";

import { User } from "@/domain/entities/User";
import { Citizen } from "@/domain/entities/Citizen";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";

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
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User(uuid(), data.email, hashedPassword, new Date(), new Date());

    const savedUser = await this.userRepository.create(user);

    const citizen = new Citizen(uuid(), data.name, data.cpf, data.phone, savedUser.id);

    return this.citizenRepository.create(citizen);
  }
}
