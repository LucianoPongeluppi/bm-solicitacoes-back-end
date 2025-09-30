import { Citizen } from '@/domain/entities/Citizen';

interface CitizenResponse  {
  id: string | null;
  name: string;
  cpf: string;
  phone: string;
  isActive: boolean;
  address: {
    id?: string | null;
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number | null;
    complement?: string | null;
  };
  userId: string;
}

export class CitizenPresenter {
  static toResponse(citizen: Citizen): CitizenResponse  {
    return {
      id: citizen.id,
      name: citizen.name,
      cpf: citizen.cpf.getValue(),
      phone: citizen.phone.getValue(),
      address: citizen.address,
      userId: citizen.userId,
      isActive: citizen.isActive
    };
  }

  static toListResponse(citizens: Citizen[]): CitizenResponse[] {
    return citizens.map(this.toResponse);
  }
}
