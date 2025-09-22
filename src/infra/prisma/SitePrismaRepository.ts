import { FindAllSitesParams, ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { prisma } from '@/config/prisma';
import { Address } from '@/domain/entities/Address';
import { AppError } from '@/shared/error/AppError';
import { Site } from '@/domain/entities/Site';
import { Prisma } from '@prisma/client';

type PrismaSite = {
    address: {
        number: number;
        id: string;
        citizenId: string | null;
        zipCode: string;
        state: string;
        city: string;
        district: string;
        street: string;
        complement: string | null;
        siteId: string | null;
    } | null;
} & {
    id: string;
    name: string;
    workers: number;
    areaInKm: number;
    latitude: number;
    longitude: number;
    citizenId: string;
};

export class SitePrismaRepository implements ISiteRepository {
  async create(site: Site): Promise<Site> {
    const created = await prisma.site.create({
      data: {
        citizenId: site.citizenId,
        name: site.name,
        areaInKm: site.areaInKm,
        workers: site.workers,
        latitude: site.latitude,
        longitude: site.longitude,
        address: site.address && {
          create: {
            zipCode: site.address.zipCode,
            street: site.address.street,
            number: site.address.number,
            complement: site.address.complement,
            district: site.address.district,
            city: site.address.city,
            state: site.address.state,
          },
        },
      },
      include: { address: true },
    });

    return this.mapToEntity(created);
  }

  async findAll(params?: FindAllSitesParams): Promise<Site[]> {
    const where: Prisma.SiteWhereInput = {};

    if (params?.userId) {
      where.citizen = { user: { id: params.userId } };
    }

    if (params?.startDate || params?.endDate) {
      where.requests = {
        some: {
          date: {
            ...(params.startDate && { gte: params.startDate }),
            ...(params.endDate && { lte: params.endDate })
          }
        }
      };
    }

    const sites = await prisma.site.findMany({
      where: where,
      include: {
        address: true,
        citizen: {
          include: {
            user: true
          }
        }
      }
    });

    return sites.map(this.mapToEntity);
  }

  async findById(id: string): Promise<Site | null> {
    const site = await prisma.site.findUnique({
      where: { id },
      include: { address: true },
    });

    return site ? this.mapToEntity(site) : null;
  }

  async findByCitizenId(citizenId: string): Promise<Site[]> {
    const sites = await prisma.site.findMany({
      where: { citizen: { id: citizenId } },
      include: { address: true }
    });

    return sites.map(this.mapToEntity);
  }

  async update(id: string, data: Partial<Site>): Promise<Site> {
    const existing = await prisma.site.findUnique({
      where: { id },
      include: { address: true }
    });

    if (!existing || !existing.address) {
      throw new AppError('Sítio não encontrado ou dados incompletos');
    }

    const updateData = {
      name: data.name ?? existing.name,
      workers: data.workers ?? existing.workers,
      areaInKm: data.areaInKm ?? existing.areaInKm,
      latitude: data.latitude ?? existing.latitude,
      longitude: data.longitude ?? existing.longitude,
      address: {
        update: {
          zipCode: data.address?.zipCode ?? existing.address.zipCode,
          street: data.address?.street ?? existing.address.street,
          number: data.address?.number ?? existing.address.number,
          complement: data.address?.complement ?? existing.address.complement,
          district: data.address?.district ?? existing.address.district,
          city: data.address?.city ?? existing.address.city,
          state: data.address?.state ?? existing.address.state,
        },
      },
    };

    try {
      const updated = await prisma.site.update({
        where: { id },
        data: updateData,
        include: { address: true },
      });

      if (!updated || !updated.address) {
        throw new AppError('Erro ao atualizar sítio: dados inválidos');
      }

      return this.mapToEntity(updated);
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Erro ao atualizar sítio. Verifique os dados informados.');
    }
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.site.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Sítio não encontrado');
    }

    await prisma.site.delete({ where: { id } });
  }

  private mapToEntity(site: PrismaSite): Site {
    const addressData = site.address
      ? { ...site.address, citizenId: undefined }
      : null;

    return new Site({
      citizenId: site.citizenId,
      id: site.id,
      name: site.name,
      areaInKm: site.areaInKm,
      latitude: site.latitude,
      longitude: site.longitude,
      workers: site.workers,
      address: addressData ? new Address(addressData) : undefined,
    });
  }
}
