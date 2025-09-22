import { Router } from 'express';
import { PlantationController } from '@/infra/http/express/controllers/PlantationController';
import { CreatePlantation } from '@/application/use-cases/plantation/CreatePlantation';
import { FindAllPlantations } from '@/application/use-cases/plantation/FindAllPlantations';
import { PlantationPrismaRepository } from '@/infra/prisma/PlantationPrismaRepository';
import { CropTypePrismaRepository } from '@/infra/prisma/CropTypePrismaRepository';
import { authMiddleware } from '../middlewares/authMiddleware';
import { plantationValidations } from './validations/plantation.validation';
import { validateRequest } from '../middlewares/validateRequest';
import { UpdatePlantation } from '@/application/use-cases/plantation/UpdatePlantation';
import { DeletePlantation } from '@/application/use-cases/plantation/DeletePlantation';
import { FindBySiteIdPlantation } from '@/application/use-cases/plantation/FindBySiteIdPlantation';
import { requireMaster } from '../middlewares/authorizationMiddleware';
import { FindByIdPlantation } from '@/application/use-cases/plantation/FindByIdPlantation';

const router = Router();

const plantationRepository = new PlantationPrismaRepository();
const cropTypeRepository = new CropTypePrismaRepository();

const createPlantation = new CreatePlantation(plantationRepository, cropTypeRepository);
const findAllPlantations = new FindAllPlantations(plantationRepository);
const findByIdPlantation = new FindByIdPlantation(plantationRepository);
const findBySiteId = new FindBySiteIdPlantation(plantationRepository);
const updatePlantation = new UpdatePlantation(plantationRepository);
const deletePlantation = new DeletePlantation(plantationRepository);

const plantationController = new PlantationController(
  createPlantation,
  findAllPlantations,
  findByIdPlantation,
  findBySiteId,
  updatePlantation,
  deletePlantation
);

router.use(authMiddleware);

router.post('/', validateRequest(plantationValidations.create), (req, res) =>
  plantationController.create(req, res)
);
router.get('/', requireMaster, (req, res) => plantationController.findAll(req, res));
router.get('/:id', (req, res) => plantationController.findById(req, res));
router.get('/site/:siteId', (req, res) => plantationController.findBySiteId(req, res));
router.put('/:id', validateRequest(plantationValidations.update), (req, res) =>
  plantationController.update(req, res)
);
router.delete('/:id', (req, res) => plantationController.delete(req, res));

export { router as plantationRoutes };
