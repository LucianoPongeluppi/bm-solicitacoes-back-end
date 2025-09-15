import { User } from '@/domain/entities/User';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { UserType } from '../enums/UserType';

export class UserFactory {
  static create(data: {
      id?: string;
      email: string;
      password: string;
      userType: UserType;
    }): User {

    return new User({
      id: data.id,
      email: new Email(data.email),
      password: new Password(data.password, false),
      userType: data.userType,
    });
  }

  static async createWithHashedPassword(
    email: string,
    rawPassword: string,
    userType: UserType,
    hasher: PasswordHasher
  ): Promise<User> {
    const hashedPassword = await hasher.hash(rawPassword);

    return UserFactory.create({ email, password: hashedPassword, userType: userType });
  }
}
