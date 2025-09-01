import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { User } from "@/domain/entities/User";

import { IUserRepository } from "@/domain/repositories/IUserRepository";

export class LoginUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: { email: string; password: string }): Promise<{ token: string; user: User }> {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password);

    if (!passwordMatch) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1h" }
    );

    return { token, user };
  }
}
