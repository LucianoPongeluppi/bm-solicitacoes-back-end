import { CropType } from './CropType';
import { Harvest } from './Harvest';

type PlantationProps = {
  id?: string | null;
  plot?: string;
  areaInSquareMt: number;
  plantedQuantity: number;
  plantedDate: Date;
  isActive?: boolean;
  siteId: string;
  cropType: CropType;
  harvests?: Harvest[];
};

export class Plantation {
  public readonly id: string | null;
  public readonly plot: string;
  public readonly areaInSquareMt: number;
  public readonly plantedQuantity: number;
  public readonly plantedDate: Date;
  public readonly isActive: boolean;
  public readonly siteId: string;
  public readonly cropType: CropType;
  public readonly harvests: Harvest[];

  constructor(props: PlantationProps) {
    this.id = props.id ?? null;
    this.plot = props.plot ?? '';
    this.areaInSquareMt = props.areaInSquareMt;
    this.plantedQuantity = props.plantedQuantity;
    this.plantedDate = props.plantedDate;
    this.isActive = props.isActive ?? true;
    this.siteId = props.siteId;
    this.cropType = props.cropType;
    this.harvests = props.harvests ?? [];
  }
}
