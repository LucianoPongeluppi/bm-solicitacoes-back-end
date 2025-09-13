import { Site } from '../entities/Site';
import { AddressFactory } from './AddressFactory';

export class SiteFactory {
  static create(data: {
    citizenId: string;
    name: string;
    areaInKm: number;
    latitude: number;
    longitude: number;
    workers: number;
    address: {
      zipCode: string;
      state: string;
      city: string;
      district: string;
      street: string;
      number: number;
      complement?: string | null;
    };
  }): Site {
    return new Site({
      citizenId: data.citizenId,
      name: data.name,
      areaInKm: data.areaInKm,
      latitude: data.latitude,
      longitude: data.longitude,
      workers: data.workers,
      address: AddressFactory.create(data.address),
    });
  }
}
