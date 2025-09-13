type CropTypeProps = {
  id?: string | null;
  name: string;
  description?: string;
  colorHexadecimal: string;
  isActive: boolean;
};

export class CropType {
  public readonly id: string | null;
  public readonly name: string;
  public readonly description?: string;
  public readonly colorHexadecimal: string;
  public readonly isActive: boolean;

  constructor(props: CropTypeProps) {
    this.id = props.id ?? null;
    this.name = props.name;
    this.description = props.description;
    this.colorHexadecimal = props.colorHexadecimal;
    this.isActive = props.isActive;
  }
}
