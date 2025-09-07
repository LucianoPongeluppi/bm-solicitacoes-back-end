import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { env } from '@/config/env';
import { AppError } from '@/shared/error/AppError';

type Unit = | 'Years' | 'Year'  | 'Yrs' | 'Yr' | 'Y' | 'Weeks'| 'Week'| 'W'| 'Days'| 'Day'| 'D' | 'Hours' | 'Hour' | 'Hrs' | 'Hr' | 'H' | 'Minutes' | 'Minute' | 'Mins' | 'Min' | 'M' | 'Seconds' | 'Second' | 'Secs' | 'Sec' | 's' | 'Milliseconds' | 'Millisecond' | 'Msecs' | 'Msec' | 'Ms';

type UnitAnyCase = Unit | Uppercase<Unit> | Lowercase<Unit>;

type StringValue =
        | `${number}`
        | `${number}${UnitAnyCase}`
        | `${number} ${UnitAnyCase}`;

export class JwtAuthService {
  private readonly secret: Secret;
  private readonly options: SignOptions;

  constructor(secret: Secret = env.JWT_SECRET || 'secret', expiresIn: number | StringValue = '1h') {
    this.secret = secret;
    this.options = { expiresIn };
  }

  generateToken(payload: object): string {
    return jwt.sign(payload, this.secret, this.options);
  }

  verifyToken<T = unknown>(token: string): T {
    try {
      return jwt.verify(token, this.secret) as T;
    } catch {
      throw new AppError('Token inválido ou expirado.');
    }
  }
}
