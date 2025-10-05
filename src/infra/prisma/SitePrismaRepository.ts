import { FindAllSitesParams, ISiteRepository, SiteStatsParams } from '@/domain/repositories/ISiteRepository';
import { prisma } from '@/config/prisma';
import { Address } from '@/domain/entities/Address';
import { AppError } from '@/shared/error/AppError';
import { Site } from '@/domain/entities/Site';
import { Prisma } from '@prisma/client';

type PrismaSite = Prisma.SiteGetPayload<{
  include: {
    address: true;
  };
}>;

export class SitePrismaRepository implements ISiteRepository {
  async create(site: Site): Promise<Site> {
    const created = await prisma.site.create({
      data: {
        citizenId: site.citizenId,
        name: site.name,
        areaInSquareMt: site.areaInSquareMt,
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

    console.log('FindAllSitesParams:', params);

    if (params?.userId) {
      where.citizen = { user: { id: params.userId } };
    }

    if (params?.workers) {
      if (typeof params.workers === 'object' && params.workers !== null && ('min' in params.workers || 'max' in params.workers)) {
        where.workers = {
          ...(params.workers.min !== undefined ? { gte: Number(params.workers.min) } : {}),
          ...(params.workers.max !== undefined ? { lte: Number(params.workers.max) } : {}),
        };
      } else {
        where.workers = Number(params.workers);
      }
    }

    if (params?.areaInSquareMt) {
      if (typeof params.areaInSquareMt === 'object' && params.areaInSquareMt !== null && ('min' in params.areaInSquareMt || 'max' in params.areaInSquareMt)) {
        where.areaInSquareMt = {
          ...(params.areaInSquareMt.min !== undefined ? { gte: Number(params.areaInSquareMt.min) } : {}),
          ...(params.areaInSquareMt.max !== undefined ? { lte: Number(params.areaInSquareMt.max) } : {}),
        };
      } else {
        where.areaInSquareMt = Number(params.areaInSquareMt);
      }
    }

    if (params?.cropTypeIds) {
      where.plantations = {
        some: {
          cropType: {
            id: { in: params.cropTypeIds }
          }
        }
      };
    }

    if (params?.requestTypeIds) {
      where.requests = {
        some: {
          category: {
            id: { in: params.requestTypeIds }
          }
        }
      };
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
      areaInSquareMt: data.areaInSquareMt ?? existing.areaInSquareMt,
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
      areaInSquareMt: site.areaInSquareMt,
      latitude: site.latitude,
      longitude: site.longitude,
      workers: site.workers,
      address: addressData ? new Address(addressData) : undefined,
    });
  }

  async getTotalWorkers(params?: SiteStatsParams): Promise<number> {
    const where: Prisma.SiteWhereInput = {};

    if (params?.startDate || params?.endDate) {
      where.plantations = {
        some: {
          plantedDate: {
            ...(params.startDate && { gte: params.startDate }),
            ...(params.endDate && { lte: params.endDate })
          }
        }
      };
    }

    if (params?.cropTypeIds && params.cropTypeIds.length > 0) {
      where.plantations = {
        some: {
          cropTypeId: { in: params.cropTypeIds }
        }
      };
    }

    const result = await prisma.site.aggregate({
      where,
      _sum: {
        workers: true
      }
    });

    return result._sum.workers || 0;
  }

  async getTotalSiteArea(params?: SiteStatsParams): Promise<number> {
    const where: Prisma.SiteWhereInput = {};

    if (params?.startDate || params?.endDate) {
      where.plantations = {
        some: {
          plantedDate: {
            ...(params.startDate && { gte: params.startDate }),
            ...(params.endDate && { lte: params.endDate })
          }
        }
      };
    }

    if (params?.cropTypeIds && params.cropTypeIds.length > 0) {
      where.plantations = {
        some: {
          cropTypeId: { in: params.cropTypeIds }
        }
      };
    }

    const result = await prisma.site.aggregate({
      where,
      _sum: {
        areaInSquareMt: true
      }
    });

    return result._sum.areaInSquareMt || 0;
  }
}
