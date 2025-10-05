import { Router } from 'express';
import { DashboardController } from '../controllers/DashboardController';
import { requireMaster } from '../middlewares/authorizationMiddleware';
import { authMiddleware } from '../middlewares/authMiddleware';
import { RequestPrismaRepository } from '@/infra/prisma/RequestPrismaRepository';
import { SitePrismaRepository } from '@/infra/prisma/SitePrismaRepository';
import { CategoryPrismaRepository } from '@/infra/prisma/CategoryPrismaRepository';
import { PlantationPrismaRepository } from '@/infra/prisma/PlantationPrismaRepository';
import { GetSystemOverview } from '@/application/use-cases/dashboard/GetSystemOverview';

const requestRepository = new RequestPrismaRepository();
const siteRepository = new SitePrismaRepository();
const categoryRepository = new CategoryPrismaRepository();
const plantationRepository = new PlantationPrismaRepository();

const getSystemOverview = new GetSystemOverview(
  requestRepository,
  siteRepository,
  categoryRepository,
  plantationRepository
);

const dashboardController = new DashboardController(getSystemOverview);

const router = Router();

router.use(authMiddleware);
router.use(requireMaster);

router.get('/overview', (req, res) => dashboardController.getOverview(req, res));

export { router as dashboardRoutes };
