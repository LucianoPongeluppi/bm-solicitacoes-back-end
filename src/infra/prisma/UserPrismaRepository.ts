import { PrismaClient } from "@prisma/client";

import { User } from "@/domain/entities/User";
import { IUserRepository } from "@/domain/repositories/IUserRepository";

const prisma = new PrismaClient();

export class UserPrismaRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        password: user.password,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
    return new User(created.id, created.email, created.password, created.createdAt, created.updatedAt);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } });
    return user ? new User(user.id, user.email, user.password, user.createdAt, user.updatedAt) : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });
    return user ? new User(user.id, user.email, user.password, user.createdAt, user.updatedAt) : null;
  }
}
