import { UserType } from '@/domain/enums/UserType';

interface TokenPayload {
  userId: string;
  email: string;
  userType: UserType;
}

declare namespace Express {
  export interface Request {
    user?: TokenPayload;
  }
}
