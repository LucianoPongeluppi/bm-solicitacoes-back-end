import jwt from 'jsonwebtoken';

import { env } from '@/config/env';

export class JwtAuthService {
  private readonly secret: string;
  private readonly expiresIn: string;

  constructor(secret = env.JWT_SECRET, expiresIn = '1h') {
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  generateToken(payload: object): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  verifyToken<T = any>(token: string): T {
    try {
      return jwt.verify(token, this.secret) as T;
    } catch (err) {
      throw new Error('Invalid or expired token.');
    }
  }
}
