import { Router } from 'express';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { requireMaster } from '@/infra/http/express/middlewares/authorizationMiddleware';
import { upsertTermSchema } from './validations/term.validation';
import { UpsertTerm } from '@/application/use-cases/Term/UpsertTerm';
import { FindByTypeTerm } from '@/application/use-cases/Term/FindByTypeTerm';
import { DeleteTerm } from '@/application/use-cases/Term/DeleteTerm';
import { TermController } from '../controllers/TermController';
import { TermPrismaRepository } from '@/infra/prisma/TermPrismaRepository';

const termRepository = new TermPrismaRepository();

const upsertTermUseCase = new UpsertTerm(termRepository);
const findTermByTypeUseCase = new FindByTypeTerm(termRepository);
const deleteTermUseCase = new DeleteTerm(termRepository);

const termController = new TermController(
  upsertTermUseCase,
  findTermByTypeUseCase,
  deleteTermUseCase,
);

const router = Router();

router.use(authMiddleware);

router.post('/', requireMaster, validateRequest(upsertTermSchema), (req, res) =>
  termController.create(req, res)
);
router.get('/:type', (req, res) => termController.findByType(req, res));
router.delete('/:id', requireMaster, (req, res) =>
  termController.delete(req, res)
);

export { router as termRoutes };
