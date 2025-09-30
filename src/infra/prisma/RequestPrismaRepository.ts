import { Request } from '@/domain/entities/Request';
import { IRequestRepository, FindAllRequestsParams } from '@/domain/repositories/IRequestRepository';
import { prisma } from '@/config/prisma';
import { Category } from '@/domain/entities/Category';
import { RequestStatus } from '@/domain/enums/RequestStatus';
import { AppError } from '@/shared/error/AppError';
import { Prisma } from '@prisma/client';
import { Site } from '@/domain/entities/Site';
import { Address } from '@/domain/entities/Address';
import { Citizen } from '@/domain/entities/Citizen';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';

type RequestWithIncludes = Prisma.RequestGetPayload<{
  include: {
    category: true;
    site: {
      include: {
        address: true;
        citizen?: {
          include: {
            address: true;
            user: true;
          };
        };
      };
    };
  };
}>;

export class RequestPrismaRepository implements IRequestRepository {
  async create(request: Request): Promise<Request> {
    const created = await prisma.request.create({
      data: {
        siteId: request.siteId,
        status: request.status,
        date: request.date,
        description: request.description,
        categoryId: request.category.id!,
      },
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      }
    });

    return this.mapToDomain(created as RequestWithIncludes);
  }

  async findById(id: string): Promise<Request | null> {
    const request = await prisma.request.findUnique({
      where: { id },
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      }
    });

    if (!request) return null;

    return this.mapToDomain(request);
  }

  async findAll(params: FindAllRequestsParams): Promise<Request[]> {
    const where: Prisma.RequestWhereInput = {};

    if (params.siteId) {
      where.siteId = params.siteId;
    }

    if (params.citizenId) {
      where.site = {
        citizen: {
          id: params.citizenId
        }
      };
    }

    if (params.status) {
      where.status = params.status;
    }

    if (params.categoryId) {
      where.categoryId = params.categoryId;
    }

    if (params.startDate || params.endDate) {
      where.date = {};
      if (params.startDate) {
        where.date.gte = params.startDate;
      }
      if (params.endDate) {
        where.date.lte = params.endDate;
      }
    }

    const requests = await prisma.request.findMany({
      where,
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async findByCitizenId(citizenId: string): Promise<Request[]> {
    const requests = await prisma.request.findMany({
      where: {
        site: {
          citizen: {
            id: citizenId
          }
        }
      },
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async findBySiteId(siteId: string): Promise<Request[]> {
    const requests = await prisma.request.findMany({
      where: { siteId },
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async findByStatus(status: RequestStatus, userId?: string): Promise<Request[]> {
    const whereCondition = {
      status,
      ...(userId && {
        site: {
          citizen: {
            userId: userId
          }
        }
      })
    };

    const requests = await prisma.request.findMany({
      where: whereCondition,
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                user: true
              }
            }
          }
        },
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async update(request: Request): Promise<Request> {
    if (!request.id) {
      throw new AppError('ID do registro é obrigatório para atualização', 400);
    }

    const updated = await prisma.request.update({
      where: { id: request.id },
      data: {
        status: request.status,
        date: request.date,
        description: request.description,
        categoryId: request.category.id!
      },
      include: {
        category: true,
        site: {
          include: {
            address: true,
            citizen: {
              include: {
                address: true,
                user: true
              }
            }
          }
        },
      }
    });

    return this.mapToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.request.delete({
      where: { id }
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapToDomain(prismaRequest: any): Request {
    const category = new Category({
      id: prismaRequest.category.id,
      name: prismaRequest.category.name,
      isActive: prismaRequest.category.isActive
    });

    let citizen: Citizen | undefined;
    if (prismaRequest.site?.citizen) {
      const citizenAddress = prismaRequest.site.citizen.address ? new Address({
        id: prismaRequest.site.citizen.address.id,
        street: prismaRequest.site.citizen.address.street,
        city: prismaRequest.site.citizen.address.city,
        state: prismaRequest.site.citizen.address.state,
        zipCode: prismaRequest.site.citizen.address.zipCode,
        district: prismaRequest.site.citizen.address.district,
        number: prismaRequest.site.citizen.address.number,
        complement: prismaRequest.site.citizen.address.complement
      }) : undefined;

      citizen = new Citizen({
        id: prismaRequest.site.citizen.id,
        name: prismaRequest.site.citizen.name,
        cpf: new Cpf(prismaRequest.site.citizen.cpf),
        phone: new Phone(prismaRequest.site.citizen.phone),
        userId: prismaRequest.site.citizen.userId,
        address: citizenAddress!
      });
    }

    const site = prismaRequest.site ? new Site({
      id: prismaRequest.site.id,
      name: prismaRequest.site.name,
      workers: prismaRequest.site.workers,
      areaInSquareMt: prismaRequest.site.areaInSquareMt,
      latitude: prismaRequest.site.latitude,
      longitude: prismaRequest.site.longitude,
      citizenId: prismaRequest.site.citizenId,
      address: prismaRequest.site.address ? new Address({
        id: prismaRequest.site.address.id,
        street: prismaRequest.site.address.street,
        city: prismaRequest.site.address.city,
        state: prismaRequest.site.address.state,
        zipCode: prismaRequest.site.address.zipCode,
        district: prismaRequest.site.address.district,
        number: prismaRequest.site.address.number,
        complement: prismaRequest.site.address.complement
      }) : undefined,
      citizen: citizen
    }) : null;

    return new Request({
      id: prismaRequest.id,
      siteId: prismaRequest.siteId,
      status: prismaRequest.status as RequestStatus,
      date: prismaRequest.date,
      description: prismaRequest.description,
      category: category,
      site: site,
    });
  }
}
