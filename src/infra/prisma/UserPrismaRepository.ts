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
        id: user.id || undefined,
        email: user.email.getValue(),
        password: user.password.getValue(),
        userType: user.userType,
      },
    });

    return new User({
      id: created.id,
      email: new Email(created.email),
      password: new Password(created.password),
      userType: created.userType as UserType
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType
      })
      : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType
      })
      : null;
  }
}
