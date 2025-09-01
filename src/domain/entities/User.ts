export class User {
  constructor(
    public id: string,
    public email: string,
    public password: string,
    public createdAt: Date,
    public updatedAt: Date
  ) {}

  changePassword(newPassword: string) {
    this.password = newPassword;
  }
}
