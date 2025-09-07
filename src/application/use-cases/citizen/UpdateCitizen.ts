import { UpdateCitizenDTO } from '@/application/dtos/CitizenDTO';
import { Citizen } from '@/domain/entities/Citizen';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';
import { Address } from '@/domain/entities/Address';
import { AppError } from '@/shared/error/AppError';

export class UpdateCitizen {
  constructor(
    private citizenRepository: ICitizenRepository,
  ) {}

  async execute(id: string, data: UpdateCitizenDTO): Promise<Citizen> {
    try {
      const citizen = await this.citizenRepository.findById(id);

      if (!citizen) {
        throw new AppError('Cidadão não encontrado');
      }

      if (data.phone && !Phone.isValid(data.phone)) {
        throw new AppError('Telefone em formato inválido. Use (XX) 9XXXX-XXXX');
      }

      if (data.address) {
        if (!data.address.zipCode || !data.address.state || !data.address.city ||
            !data.address.district || !data.address.street || !data.address.number) {
          throw new AppError('Todos os campos obrigatórios do endereço devem ser preenchidos');
        }
      }

      const updatedCitizen = new Citizen({
        id: citizen.id,
        name: data.name ?? citizen.name,
        cpf: data.cpf ? new Cpf(data.cpf) : citizen.cpf,
        phone: data.phone ? new Phone(data.phone) : citizen.phone,
        address: data.address ? new Address(data.address) : citizen.address,
        userId: citizen.userId,
      });

      return this.citizenRepository.update(id, updatedCitizen);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Erro ao atualizar cidadão. Verifique os dados e tente novamente.');
    }
  }
}
