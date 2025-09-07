export class Password {
  private readonly value: string;

  constructor(value: string) {
    if (!Password.isStrong(value)) {
      throw new Error(
        'Password must be at least 8 characters, contain uppercase, lowercase, number and special character'
      );
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }

  static isStrong(password: string): boolean {
    const minLength = 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[@$!%*?&]/.test(password);

    return (
      password.length >= minLength &&
      hasUpper &&
      hasLower &&
      hasNumber &&
      hasSpecial
    );
  }
}
