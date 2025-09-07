import { AppError } from '@/shared/error/AppError';

export class Password {
  private readonly value: string;

  constructor(value: string, validateStrength: boolean = true) {
    if (validateStrength && !Password.isStrong(value)) {
      throw new AppError(
        'Senha deve ter pelo menos 8 caracteres, conter maiúsculas, minúsculas, número e caractere especial'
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
