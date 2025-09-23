import { Router } from 'express';
import { CreateHarvest } from '@/application/use-cases/harvest/CreateHarvest';
import { FindAllHarvests } from '@/application/use-cases/harvest/FindAllHarvests';
import { DeleteHarvest } from '@/application/use-cases/harvest/DeleteHarvest';
import { HarvestPrismaRepository } from '@/infra/prisma/HarvestPrismaRepository';
import { HarvestController } from '@/infra/http/express/controllers/HarvestController';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { createHarvestSchema } from './validations/harvest.validation';
import { requireMaster } from '../middlewares/authorizationMiddleware';
import { FindByPlantationIdHarvests } from '@/application/use-cases/harvest/FindByPlantationIdHarvests';

const harvestRepository = new HarvestPrismaRepository();

const createHarvest = new CreateHarvest(harvestRepository);
const findAllHarvests = new FindAllHarvests(harvestRepository);
const findByPlantationIdHarvests = new FindByPlantationIdHarvests(harvestRepository);
const deleteHarvest = new DeleteHarvest(harvestRepository);

const harvestController = new HarvestController(
  createHarvest,
  findAllHarvests,
  findByPlantationIdHarvests,
  deleteHarvest
);

const router = Router();

router.use(authMiddleware);

router.post('/', validateRequest(createHarvestSchema), (req, res) =>
  harvestController.create(req, res)
);
router.get('/', requireMaster, (req, res) => harvestController.findAll(req, res));
router.get('/plantation/:plantationId', (req, res) =>
  harvestController.findByPlantationId(req, res)
);
router.delete('/:id', (req, res) =>
  harvestController.delete(req, res)
);

export { router as harvestRoutes };
