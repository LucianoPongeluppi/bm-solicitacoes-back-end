import { Router } from "express";
import { CitizenController } from "@/infra/http/express/controllers/CitizenController";
import { validateRequest } from "@/infra/http/express/middlewares/validateRequest";
import { createCitizenSchema, updateCitizenSchema } from "@/infra/http/express/routes/validations/citizen.validation";
import { CreateCitizen } from "@/application/use-cases/citizen/CreateCitizen";
import { FindAllCitizen } from "@/application/use-cases/citizen/FindAllCitizen";
import { FindByIdCitizen } from "@/application/use-cases/citizen/FindByIdCitizen";
import { UpdateCitizen } from "@/application/use-cases/citizen/UpdateCitizen";
import { DeleteCitizen } from "@/application/use-cases/citizen/DeleteCitizen";
import { CitizenRegistrationService } from "@/domain/services/CitizenRegistrationService";
import { UserPrismaRepository } from "@/infra/prisma/UserPrismaRepository";
import { CitizenPrismaRepository } from "@/infra/prisma/CitizenPrismaRepository";
import { BcryptPasswordHasher } from "@/infra/security/BcryptPasswordHasher";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

const userRepository = new UserPrismaRepository();
const citizenRepository = new CitizenPrismaRepository();
const passwordHasher = new BcryptPasswordHasher();

const citizenRegistrationService = new CitizenRegistrationService(
  userRepository,
  citizenRepository,
  passwordHasher
);

const createCitizen = new CreateCitizen(citizenRegistrationService);
const findAllCitizen = new FindAllCitizen(citizenRepository);
const findByIdCitizen = new FindByIdCitizen(citizenRepository);
const updateCitizen = new UpdateCitizen(citizenRepository);
const deleteCitizen = new DeleteCitizen(citizenRepository);

const citizenController = new CitizenController({
  create: createCitizen.execute.bind(createCitizen),
  findAll: findAllCitizen.execute.bind(findAllCitizen),
  findById: findByIdCitizen.execute.bind(findByIdCitizen),
  update: updateCitizen.execute.bind(updateCitizen),
  delete: deleteCitizen.execute.bind(deleteCitizen),
});

router.post("/", validateRequest(createCitizenSchema), citizenController.create);
router.get("/", authMiddleware, citizenController.findAll);
router.get("/:id", authMiddleware, citizenController.findById);
router.put("/:id", authMiddleware, validateRequest(updateCitizenSchema), citizenController.update);
router.delete("/:id", authMiddleware, citizenController.delete);

export default router;