import { Site } from '@/domain/entities/Site';

interface SiteResponse {
  id: string | null;
  name: string;
  areaInSquareMt: number;
  latitude: number;
  longitude: number;
  workers: number;
  address: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number | null;
    complement?: string | null;
  } | undefined;
}

export class SitePresenter {
  static toResponse(site: Site): SiteResponse {
    return {
      id: site.id,
      name: site.name,
      areaInSquareMt: site.areaInSquareMt,
      latitude: site.latitude,
      longitude: site.longitude,
      workers: site.workers,
      address: site.address
    };
  }

  static toListResponse(sites: Site[]): SiteResponse[] {
    return sites.map(this.toResponse);
  }
}
