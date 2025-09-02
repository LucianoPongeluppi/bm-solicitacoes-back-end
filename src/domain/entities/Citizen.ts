import { Cpf } from "../value-objects/Cpf";
import { Phone } from "../value-objects/Phone";

export class Citizen {
  constructor(
    public id: string,
    public name: string,
    public cpf: Cpf,
    public phone: Phone,
    public userId: string
  ) {}
}