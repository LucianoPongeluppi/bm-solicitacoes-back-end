import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";

import { User } from "@/domain/entities/User";

import { IUserRepository } from "@/domain/repositories/IUserRepository";

export class CreateUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: { email: string; password: string }): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User(
      uuid(),
      data.email,
      hashedPassword,
      new Date(),
      new Date()
    );

    return this.userRepository.create(user);
  }
}