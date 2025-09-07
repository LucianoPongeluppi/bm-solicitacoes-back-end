import { AppError } from '@/shared/error/AppError';

export class Email {
  private readonly value: string;

  constructor(value: string) {
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      throw new AppError('E-mail inválido');
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }
}
