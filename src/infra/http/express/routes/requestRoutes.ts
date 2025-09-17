import { Router } from 'express';
import { RequestController } from '@/infra/http/express/controllers/RequestController';
import { CreateRequest } from '@/application/use-cases/request/CreateRequest';
import { FindAllRequests } from '@/application/use-cases/request/FindAllRequests';
import { FindByIdRequest } from '@/application/use-cases/request/FindByIdRequest';
import { UpdateRequest } from '@/application/use-cases/request/UpdateRequest';
import { DeleteRequest } from '@/application/use-cases/request/DeleteRequest';
import { RequestPrismaRepository } from '@/infra/prisma/RequestPrismaRepository';
import { CategoryPrismaRepository } from '@/infra/prisma/CategoryPrismaRepository';
import { authMiddleware } from '../middlewares/authMiddleware';
import { validateRequest } from '../middlewares/validateRequest';
import { requestValidations } from './validations/request.validation';
import { FindByCitizenIdRequest } from '@/application/use-cases/request/FindByCitizenIdRequests';
import { FindBySiteIdRequest } from '@/application/use-cases/request/FindBySiteIdRequests';
import { FindByStatusRequest } from '@/application/use-cases/request/FindByStatusRequests';

const router = Router();

const requestRepository = new RequestPrismaRepository();
const categoryRepository = new CategoryPrismaRepository();

const createRequest = new CreateRequest(requestRepository, categoryRepository);
const findAllRequests = new FindAllRequests(requestRepository);
const findByIdRequest = new FindByIdRequest(requestRepository);
const findByCitizenIdRequest = new FindByCitizenIdRequest(requestRepository);
const findBySiteIdRequest = new FindBySiteIdRequest(requestRepository);
const findByStatusRequest = new FindByStatusRequest(requestRepository);
const updateRequest = new UpdateRequest(requestRepository, categoryRepository);
const deleteRequest = new DeleteRequest(requestRepository);

const requestController = new RequestController(
  createRequest,
  findAllRequests,
  findByIdRequest,
  findByCitizenIdRequest,
  findByStatusRequest,
  findBySiteIdRequest,
  updateRequest,
  deleteRequest
);

router.use(authMiddleware);

router.post('/', validateRequest(requestValidations.create), (req, res) =>
  requestController.create(req, res)
);
router.get('/', validateRequest(requestValidations.findAll), (req, res) => requestController.findAll(req, res));
router.get('/:id', (req, res) => requestController.findById(req, res));
router.get('/citizen/:citizenId', (req, res) => requestController.findByCitizenId(req, res));
router.get('/status/:status', (req, res) => requestController.findByStatus(req, res));
router.get('/site/:siteId', (req, res) => requestController.findBySiteId(req, res));
router.put('/:id', validateRequest(requestValidations.update), (req, res) =>
  requestController.update(req, res)
);
router.delete('/:id', (req, res) => requestController.delete(req, res));

export { router as requestRoutes };
