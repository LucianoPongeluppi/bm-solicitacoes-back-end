import { RequestStatus } from '../enums/RequestStatus';
import { Category } from './Category';
import { Site } from './Site';

type RequestProps = {
  id?: string | null;
  siteId: string | null;
  status: RequestStatus;
  date: Date;
  description: string;
  category: Category;
  site?: Site | null;
};

export class Request {
  public readonly id: string | null;
  public readonly siteId: string | null;
  public readonly status: RequestStatus;
  public readonly date: Date;
  public readonly description: string;
  public readonly category: Category;
  public readonly site: Site | null;

  constructor(props: RequestProps) {
    this.id = props.id ?? null;
    this.siteId = props.siteId;
    this.status = props.status;
    this.date = props.date;
    this.description = props.description;
    this.category = props.category;
    this.site = props.site || null;
  }
}
