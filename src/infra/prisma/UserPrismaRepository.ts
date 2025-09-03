import { PrismaClient } from "@prisma/client";
import { User } from "@/domain/entities/User";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { Email } from "@/domain/value-objects/Email";
import { Password } from "@/domain/value-objects/Password";
import { prisma } from "@/config/prisma";

export class UserPrismaRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email.getValue(),
        password: user.password.getValue(),
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });

    return new User(
      created.id,
      new Email(created.email),
      new Password(created.password),
      created.createdAt,
      created.updatedAt
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const u = await prisma.user.findUnique({ where: { email } });
    return u
      ? new User(
          u.id,
          new Email(u.email),
          new Password(u.password),
          u.createdAt,
          u.updatedAt
        )
      : null;
  }

  async findById(id: string): Promise<User | null> {
    const u = await prisma.user.findUnique({ where: { id } });
    return u
      ? new User(
          u.id,
          new Email(u.email),
          new Password(u.password),
          u.createdAt,
          u.updatedAt
        )
      : null;
  }
}