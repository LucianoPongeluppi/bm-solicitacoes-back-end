export class Address {
  constructor(
    public id: string,
    public zipCode: string,
    public state: string,
    public city: string,
    public district: string,
    public street: string,
    public number: number,
    public complement: string | null
  ) {}
}
