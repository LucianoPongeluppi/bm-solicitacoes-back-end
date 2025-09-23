type HarvestProps = {
  id?: string | null;
  quantityInKg: number;
  harvestDate: Date;
  plantationId: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class Harvest {
  public readonly id: string | null;
  public readonly quantityInKg: number;
  public readonly harvestDate: Date;
  public readonly plantationId: string;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: HarvestProps) {
    this.id = props.id ?? null;
    this.quantityInKg = props.quantityInKg;
    this.harvestDate = props.harvestDate;
    this.plantationId = props.plantationId;
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }
}
