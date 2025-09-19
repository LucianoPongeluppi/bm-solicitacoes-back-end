import { UpdatePlantationDTO } from '@/application/dtos/PlantationDTO';
import { Plantation } from '@/domain/entities/Plantation';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';

export class UpdatePlantation {
  constructor(
    private plantationRepository: IPlantationRepository,
  ) {}

  async execute(id: string, data: UpdatePlantationDTO): Promise<Plantation> {
    const plantation = await this.plantationRepository.update(id, data);

    return plantation;
  }
}
