import { Request } from '@/domain/entities/Request';
import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { prisma } from '@/config/prisma';
import { Category } from '@/domain/entities/Category';
import { Image } from '@/domain/entities/Image';
import { RequestStatus } from '@/domain/enums/RequestStatus';
import { AppError } from '@/shared/error/AppError';
import { $Enums } from '@prisma/client';

type PrismaRequest = {
    category: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        color: string;
        isActive: boolean;
        adminId: string | null;
    };
    images: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        requestId: string;
    }[];
} & {
    id: string;
    status: $Enums.RequestStatus;
    date: Date;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    siteId: string;
    categoryId: string;
}

export class RequestPrismaRepository implements IRequestRepository {
  async create(request: Request): Promise<Request> {
    console.log('RequestPrismaRepository instantiated', request);
    const created = await prisma.request.create({
      data: {
        siteId: request.siteId,
        status: request.status,
        date: request.date,
        description: request.description,
        categoryId: request.category.id!,
        images: {
          create: request.images.map(image => ({
            url: image.url
          }))
        }
      },
      include: {
        category: true,
        images: true
      }
    });

    return this.mapToDomain(created);
  }

  async findById(id: string): Promise<Request | null> {
    const request = await prisma.request.findUnique({
      where: { id },
      include: {
        category: true,
        images: true
      }
    });

    if (!request) return null;

    return this.mapToDomain(request);
  }

  async findAll(): Promise<Request[]> {
    const requests = await prisma.request.findMany({
      include: {
        category: true,
        images: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async findByUserId(userId: string): Promise<Request[]> {
    const requests = await prisma.request.findMany({
      where: {
        site: {
          citizen: {
            userId: userId
          }
        }
      },
      include: {
        category: true,
        images: true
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
        images: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async findByStatus(status: RequestStatus): Promise<Request[]> {
    const requests = await prisma.request.findMany({
      where: { status },
      include: {
        category: true,
        images: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return requests.map(request => this.mapToDomain(request));
  }

  async update(request: Request): Promise<Request> {
    if (!request.id) {
      throw new AppError('Request ID is required for update');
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
        images: true
      }
    });

    return this.mapToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.request.delete({
      where: { id }
    });
  }

  private mapToDomain(prismaRequest: PrismaRequest): Request {
    const category = new Category({
      id: prismaRequest.category.id,
      name: prismaRequest.category.name,
      color: prismaRequest.category.color,
      isActive: prismaRequest.category.isActive
    });

    const images = prismaRequest.images?.map((image: {url: string; id: string}) =>
      new Image({
        id: image.id,
        url: image.url
      })
    ) || [];

    return new Request({
      id: prismaRequest.id,
      siteId: prismaRequest.siteId,
      status: prismaRequest.status as RequestStatus,
      date: prismaRequest.date,
      description: prismaRequest.description,
      category: category,
      images
    });
  }
}
