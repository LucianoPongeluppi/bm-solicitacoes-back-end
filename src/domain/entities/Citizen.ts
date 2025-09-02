import { Cpf } from "../value-objects/Cpf";
import { Phone } from "../value-objects/Phone";
import { Address } from "./Address";

export class Citizen {
  constructor(
    public id: string,
    public name: string,
    public cpf: Cpf,
    public phone: Phone,
    public address: Address,
    public userId: string,
  ) {}
}