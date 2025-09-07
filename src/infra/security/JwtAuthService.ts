import jwt, { Secret, SignOptions } from 'jsonwebtoken';

import { env } from '@/config/env';

export class JwtAuthService {
  private readonly secret: Secret;
  private readonly options: SignOptions;

  constructor(secret: Secret = env.JWT_SECRET || 'secret', expiresIn: number | string = '1h') {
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
      throw new Error('Invalid or expired token.');
    }
  }
}
