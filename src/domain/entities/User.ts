import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { UserType } from '@/domain/enums/UserType';

type UserProps = {
  id?: string | null;
  email: Email;
  password: Password;
  userType: UserType;
  deletedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export class User {
  public readonly id: string | null;
  public readonly email: Email;
  public readonly password: Password;
  public readonly userType: UserType;
  public readonly deletedAt: Date | null;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(props: UserProps) {
    this.id = props.id ?? null;
    this.email = props.email;
    this.password = props.password;
    this.userType = props.userType;
    this.deletedAt = props.deletedAt ?? null;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  public isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  public isActive(): boolean {
    return this.deletedAt === null;
  }
}
