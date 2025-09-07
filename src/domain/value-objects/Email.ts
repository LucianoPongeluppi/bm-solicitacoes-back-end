export class Email {
  private readonly value: string;

  constructor(value: string) {
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      throw new Error('Invalid email format');
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }
}