import { Request } from '@/domain/entities/Request';
import { RequestStatus } from '@/domain/enums/RequestStatus';

export interface IRequestRepository {
  create(request: Request): Promise<Request>;
  findById(id: string): Promise<Request | null>;
  findByCitizenId(citizenId: string): Promise<Request[]>;
  findBySiteId(siteId: string): Promise<Request[]>;
  findByStatus(status: RequestStatus): Promise<Request[]>;
  findAll(): Promise<Request[]>;
  update(request: Request): Promise<Request>;
  delete(id: string): Promise<void>;
}
