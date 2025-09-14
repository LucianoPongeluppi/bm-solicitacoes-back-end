import { CropType } from './CropType';

type PlantationProps = {
  id?: string | null;
  areaInKm: number;
  plantedQuantityInKg: number;
  plantedDate: Date;
  harvestedQuantityInKg?: number | null;
  harvestedDate?: Date | null;
  isActive?: boolean;
  siteId: string;
  cropType: CropType;
};

export class Plantation {
  public readonly id: string | null;
  public readonly areaInKm: number;
  public readonly plantedQuantityInKg: number;
  public readonly plantedDate: Date;
  public readonly harvestedQuantityInKg: number | null;
  public readonly harvestedDate: Date | null;
  public readonly isActive: boolean;
  public readonly siteId: string;
  public readonly cropType: CropType;

  constructor(props: PlantationProps) {
    this.id = props.id ?? null;
    this.areaInKm = props.areaInKm;
    this.plantedQuantityInKg = props.plantedQuantityInKg;
    this.plantedDate = props.plantedDate;
    this.harvestedQuantityInKg = props.harvestedQuantityInKg ?? null;
    this.harvestedDate = props.harvestedDate ?? null;
    this.isActive = props.isActive ?? true;
    this.siteId = props.siteId;
    this.cropType = props.cropType;
  }
}
