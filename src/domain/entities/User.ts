import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { UserType } from '@/domain/enums/UserType';

export class User {
  constructor(
    public id: string,
    public email: Email,
    public password: Password,
    public userType: UserType,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}
