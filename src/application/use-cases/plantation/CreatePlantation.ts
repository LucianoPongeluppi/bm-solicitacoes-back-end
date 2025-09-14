import { Plantation } from '@/domain/entities/Plantation';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';
import { ICropTypeRepository } from '@/domain/repositories/ICropTypeRepository';
import { CreatePlantationDTO } from '@/application/dtos/PlantationDTO';
import { AppError } from '@/shared/error/AppError';

export class CreatePlantation {
  constructor(
    private plantationRepository: IPlantationRepository,
    private cropTypeRepository: ICropTypeRepository
  ) {}

  async execute(data: CreatePlantationDTO): Promise<Plantation> {
    const cropType = await this.cropTypeRepository.findById(data.cropTypeId);

    if (!cropType) {
      throw new AppError('Plantação não encontrada', 404);
    }

    const plantation = new Plantation({
      areaInKm: data.areaInKm,
      plantedQuantityInKg: data.plantedQuantityInKg,
      plantedDate: data.plantedDate,
      harvestedQuantityInKg: data.harvestedQuantityInKg,
      harvestedDate: data.harvestedDate,
      siteId: data.siteId,
      cropType
    });

    return await this.plantationRepository.create(plantation);
  }
}
