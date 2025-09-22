import { Router } from 'express';
import { DashboardController } from '../controllers/DashboardController';
import { requireMaster } from '../middlewares/authorizationMiddleware';
import { authMiddleware } from '../middlewares/authMiddleware';
import { RequestPrismaRepository } from '@/infra/prisma/RequestPrismaRepository';
import { SitePrismaRepository } from '@/infra/prisma/SitePrismaRepository';
import { CategoryPrismaRepository } from '@/infra/prisma/CategoryPrismaRepository';
import { GetSystemOverview } from '@/application/use-cases/dashboard/GetSystemOverview';

const requestRepository = new RequestPrismaRepository();
const siteRepository = new SitePrismaRepository();
const categoryRepository = new CategoryPrismaRepository();

const getSystemOverview = new GetSystemOverview(
  requestRepository,
  siteRepository,
  categoryRepository
);

const dashboardController = new DashboardController(getSystemOverview);

const router = Router();

router.use(authMiddleware);
router.use(requireMaster);

router.get('/overview', (req, res) => dashboardController.getOverview(req, res));
router.get('/requests', (req, res) => dashboardController.getRequestStats(req, res));
router.get('/sites', (req, res) => dashboardController.getSiteStats(req, res));

export { router as dashboardRoutes };
