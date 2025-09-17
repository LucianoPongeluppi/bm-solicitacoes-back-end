import { RequestStatus } from '../enums/RequestStatus';
import { Image } from './Image';
import { Category } from './Category';
import { Site } from './Site';

type RequestProps = {
  id?: string | null;
  siteId: string;
  status: RequestStatus;
  date: Date;
  description: string;
  category: Category;
  images?: Image[];
  site?: Site;
};

export class Request {
  public readonly id: string | null;
  public readonly siteId: string;
  public readonly status: RequestStatus;
  public readonly date: Date;
  public readonly description: string;
  public readonly category: Category;
  public readonly images: Image[];
  public readonly site: Site;

  constructor(props: RequestProps) {
    this.id = props.id ?? null;
    this.siteId = props.siteId;
    this.status = props.status;
    this.date = props.date;
    this.description = props.description;
    this.category = props.category;
    this.images = props.images || [];
    this.site = props.site!;
  }
}
