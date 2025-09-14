import { Router } from 'express';
import { PlantationController } from '@/infra/http/express/controllers/PlantationController';
import { CreatePlantation } from '@/application/use-cases/plantation/CreatePlantation';
import { FindAllPlantations } from '@/application/use-cases/plantation/FindAllPlantations';
import { PlantationPrismaRepository } from '@/infra/prisma/PlantationPrismaRepository';
import { CropTypePrismaRepository } from '@/infra/prisma/CropTypePrismaRepository';
import { authMiddleware } from '../middlewares/authMiddleware';
import { plantationValidations } from './validations/plantation.validation';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();

const plantationRepository = new PlantationPrismaRepository();
const cropTypeRepository = new CropTypePrismaRepository();

const createPlantation = new CreatePlantation(plantationRepository, cropTypeRepository);
const findAllPlantations = new FindAllPlantations(plantationRepository);

const plantationController = new PlantationController(
  createPlantation,
  findAllPlantations
);

router.use(authMiddleware);

router.post('/', validateRequest(plantationValidations.create), (req, res) =>
  plantationController.create(req, res)
);
router.get('/', (req, res) => plantationController.findAll(req, res));

export { router as plantationRoutes };
