import { v4 as uuid } from 'uuid';
import { User } from '@/domain/entities/User';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { PasswordHasher } from '@/application/services/PasswordHasher';

export class UserFactory {
  static create(email: string, hashedPassword: string): User {
    return new User(
      uuid(),
      new Email(email),
      new Password(hashedPassword, false),
      new Date(),
      new Date()
    );
  }

  static async createWithHashedPassword(
    email: string,
    rawPassword: string,
    hasher: PasswordHasher
  ): Promise<User> {
    const hashedPassword = await hasher.hash(rawPassword);

    return UserFactory.create(email, hashedPassword);
  }
}
