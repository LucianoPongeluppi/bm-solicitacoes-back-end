import { v4 as uuid } from 'uuid';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { User } from '@/domain/entities/User';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { AppError } from '@/shared/error/AppError';
import { UserType } from '@/domain/enums/UserType';

export class CreateUser {
  constructor(
    private userRepository: IUserRepository,
    private hasher: PasswordHasher
  ) {}

  async execute(data: { email: string; password: string }): Promise<User> {
    const email = new Email(data.email);
    const rawPassword = new Password(data.password);

    const existing = await this.userRepository.findByEmail(email.getValue());

    if (existing) {
      throw new AppError('Usuário já cadastrado');
    }

    const hash = await this.hasher.hash(rawPassword.getValue());
    const hashed = new Password(hash);

    const user = new User({
      id: uuid(),
      email: email,
      password: hashed,
      userType: UserType.MASTER
    });

    return this.userRepository.create(user);
  }
}
