export class RefreshToken {
  constructor(
    public id: string,
    public token: string,
    public userId: string,
    public expiresAt: Date,
    public isRevoked: boolean,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}
