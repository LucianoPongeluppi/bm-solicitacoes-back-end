type CategoryProps = {
  id?: string | null;
  name: string;
  color: string;
  isActive: boolean;
};

export class Category {
  public readonly id: string | null;
  public readonly name: string;
  public readonly color: string;
  public readonly isActive: boolean;

  constructor(props: CategoryProps) {
    this.id = props.id ?? null;
    this.name = props.name;
    this.color = props.color;
    this.isActive = props.isActive;
  }
}
