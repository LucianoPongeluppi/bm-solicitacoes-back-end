import { Request } from '../entities/Request';
import { RequestStatus } from '../enums/RequestStatus';
import { Category } from '../entities/Category';
import { Image } from '../entities/Image';

type RequestFactoryProps = {
  id?: string;
  siteId: string;
  status: RequestStatus;
  date: Date;
  description: string;
  category: Category;
  images?: Image[];
};

export class RequestFactory {
  static create(data: RequestFactoryProps): Request {
    return new Request({
      siteId: data.siteId,
      status: data.status,
      date: data.date,
      description: data.description,
      category: data.category,
      images: data.images || [],
    });
  }
}
