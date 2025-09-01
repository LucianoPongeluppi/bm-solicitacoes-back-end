import { Citizen } from "@/domain/entities/Citizen";

export interface ICitizenRepository {
  create(user: Citizen): Promise<Citizen>;
}
