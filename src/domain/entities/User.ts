import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';

export class User {
  constructor(
    public id: string,
    public email: Email,
    public password: Password,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}