import { Request } from '@/domain/entities/Request';

type RequestResponse = {
  id: string;
  status: string;
  date: string;
  description: string;
  category: {
    id: string;
    name: string;
    isActive: boolean;
  };
  site: {
    id: string;
    name: string;
    workers: number;
    areaInSquareMt: number;
    latitude: number;
    longitude: number;
    citizenId: string;
    address?: {
      id: string;
      street: string;
      city: string;
      state: string;
      zipCode: string;
      district: string;
      number: number | null;
      complement: string | null;
    };
    citizen?: {
      id: string;
      name: string;
      cpf: string;
      phone: string;
      userId: string;
      address: {
        id: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        district: string;
        number: number | null;
        complement: string | null;
      };
    };
  } | null;
};

export class RequestPresenter {
  static toResponse(request: Request): RequestResponse {
    return {
      id: request.id!,
      status: request.status,
      date: request.date.toISOString(),
      description: request.description,
      category: {
        id: request.category.id!,
        name: request.category.name,
        isActive: request.category.isActive,
      },
      site: request.site ? {
        id: request.site.id!,
        name: request.site.name,
        workers: request.site.workers,
        areaInSquareMt: request.site.areaInSquareMt,
        latitude: request.site.latitude,
        longitude: request.site.longitude,
        citizenId: request.site.citizenId,
        address: request.site.address ? {
          id: request.site.address.id!,
          street: request.site.address.street,
          city: request.site.address.city,
          state: request.site.address.state,
          zipCode: request.site.address.zipCode,
          district: request.site.address.district,
          number: request.site.address.number,
          complement: request.site.address.complement || null,
        } : undefined,
        citizen: request.site.citizen ? {
          id: request.site.citizen.id!,
          name: request.site.citizen.name,
          cpf: request.site.citizen.cpf.getValue(),
          phone: request.site.citizen.phone.getValue(),
          userId: request.site.citizen.userId,
          address: {
            id: request.site.citizen.address.id!,
            street: request.site.citizen.address.street,
            city: request.site.citizen.address.city,
            state: request.site.citizen.address.state,
            zipCode: request.site.citizen.address.zipCode,
            district: request.site.citizen.address.district,
            number: request.site.citizen.address.number,
            complement: request.site.citizen.address.complement || null,
          }
        } : undefined,
      } : null,
    };
  }

  static toListResponse(requests: Request[]): RequestResponse[] {
    return requests.map(request => this.toResponse(request));
  }
}
