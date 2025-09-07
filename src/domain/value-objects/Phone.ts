export class Phone {
  private readonly value: string;

  constructor(value: string) {
    if (!Phone.isValid(value)) {
      throw new Error('Invalid phone format. Expected format: (11) 91111-1111');
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }

  static isValid(phone: string): boolean {
    const regex = /^\(\d{2}\)\s9\d{4}-\d{4}$/;
    return regex.test(phone);
  }
}