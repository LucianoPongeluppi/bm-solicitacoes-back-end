import { Request } from '@/domain/entities/Request';
import { RequestStatus } from '@/domain/enums/RequestStatus';

export interface FindAllRequestsParams {
  siteId?: string;
  citizenId?: string;
  status?: RequestStatus;
  categoryId?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface IRequestRepository {
  create(request: Request): Promise<Request>;
  findById(id: string): Promise<Request | null>;
  findByCitizenId(citizenId: string): Promise<Request[]>;
  findBySiteId(siteId: string): Promise<Request[]>;
  findByStatus(status: RequestStatus, userId?: string): Promise<Request[]>;
  findAll(params: FindAllRequestsParams): Promise<Request[]>;
  update(request: Request): Promise<Request>;
  delete(id: string): Promise<void>;
}
