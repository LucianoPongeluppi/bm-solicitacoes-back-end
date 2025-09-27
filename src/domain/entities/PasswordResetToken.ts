export class PasswordResetCode {
  constructor(
    public id: string,
    public code: string,
    public userId: string,
    public expiresAt: Date,
    public isUsed: boolean,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}
