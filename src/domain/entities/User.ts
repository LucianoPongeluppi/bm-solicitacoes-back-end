import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { UserType } from '@/domain/enums/UserType';

type SiteProps = {
  id?: string | null;
  email: Email;
  password: Password;
  userType: UserType;
};

export class User {
  public readonly id: string | null;
  public readonly email: Email;
  public readonly password: Password;
  public readonly userType: UserType;

  constructor(props: SiteProps) {
    this.id = props.id ?? null;
    this.email = props.email;
    this.password = props.password;
    this.userType = props.userType;
  }
}
