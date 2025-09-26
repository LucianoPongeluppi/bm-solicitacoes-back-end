import { Router } from 'express';
import { CreateSite } from '@/application/use-cases/site/CreateSite';
import { FindAllSites } from '@/application/use-cases/site/FindAllSites';
import { FindByIdSite } from '@/application/use-cases/site/FindByIdSite';
import { UpdateSite } from '@/application/use-cases/site/UpdateSite';
import { DeleteSite } from '@/application/use-cases/site/DeleteSite';
import { SitePrismaRepository } from '@/infra/prisma/SitePrismaRepository';
import { SiteController } from '@/infra/http/express/controllers/SiteController';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { siteValidations } from './validations/site.validation';
import { FindByCitizenId } from '@/application/use-cases/site/FindSiteByCitizenId';

const siteRepository = new SitePrismaRepository();

const createSiteUseCase = new CreateSite(siteRepository);
const findAllSitesUseCase = new FindAllSites(siteRepository);
const findByIdSiteUseCase = new FindByIdSite(siteRepository);
const findByCitizenId = new FindByCitizenId(siteRepository);
const updateSiteUseCase = new UpdateSite(siteRepository);
const deleteSiteUseCase = new DeleteSite(siteRepository);

const siteController = new SiteController(
  createSiteUseCase,
  findAllSitesUseCase,
  findByIdSiteUseCase,
  findByCitizenId,
  updateSiteUseCase,
  deleteSiteUseCase
);

const router = Router();

router.use(authMiddleware);

router.post('/', validateRequest(siteValidations.create), (req, res) =>
  siteController.create(req, res)
);
router.get('/', validateRequest(siteValidations.findAll), (req, res) => siteController.findAll(req, res));
router.get('/:id', (req, res) =>
  siteController.findById(req, res)
);
router.get('/citizen/:citizenId', (req, res) =>
  siteController.findByCitizenId(req, res)
);
router.put('/:id', validateRequest(siteValidations.update), (req, res) =>
  siteController.update(req, res)
);
router.delete('/:id', (req, res) =>
  siteController.delete(req, res)
);

export { router as siteRoutes };
