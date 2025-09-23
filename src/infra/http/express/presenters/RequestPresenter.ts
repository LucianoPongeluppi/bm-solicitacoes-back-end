import { Request } from '@/domain/entities/Request';

type RequestResponse = {
  id: string;
  siteId: string | null;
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
      number: number;
      complement: string | null;
    };
  } | null;
};

export class RequestPresenter {
  static toResponse(request: Request): RequestResponse {
    return {
      id: request.id!,
      siteId: request.siteId,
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
      } : null,
    };
  }

  static toListResponse(requests: Request[]): RequestResponse[] {
    return requests.map(request => this.toResponse(request));
  }
}
