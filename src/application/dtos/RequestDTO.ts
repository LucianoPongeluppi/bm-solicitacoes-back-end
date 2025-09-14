import { RequestStatus } from '@/domain/enums/RequestStatus';

export type CreateRequestDTO = {
  siteId: string;
  status?: RequestStatus;
  date: Date;
  description: string;
  categoryId: string;
  images?: Array<{
    url: string;
  }>;
};

export type UpdateRequestDTO = Partial<Omit<CreateRequestDTO, 'siteId'>> & {
  status?: RequestStatus;
};
