import { User } from '@/domain/entities/User';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { UserType } from '@/domain/enums/UserType';
import { prisma } from '@/config/prisma';

export class UserPrismaRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email.getValue(),
        password: user.password.getValue(),
        userType: user.userType,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });

    return new User(
      created.id,
      new Email(created.email),
      new Password(created.password),
      created.userType as UserType,
      created.createdAt,
      created.updatedAt
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } });

    return user
      ? new User(
        user.id,
        new Email(user.email),
        new Password(user.password),
        user.userType as UserType,
        user.createdAt,
        user.updatedAt
      )
      : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });

    return user
      ? new User(
        user.id,
        new Email(user.email),
        new Password(user.password),
        user.userType as UserType,
        user.createdAt,
        user.updatedAt
      )
      : null;
  }
}
