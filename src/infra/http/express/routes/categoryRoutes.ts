import { Router } from 'express';
import { CreateCategory } from '@/application/use-cases/category/CreateCategory';
import { FindAllCategories } from '@/application/use-cases/category/FindAllCategories';
import { FindByIdCategory } from '@/application/use-cases/category/FindByIdCategory';
import { UpdateCategory } from '@/application/use-cases/category/UpdateCategory';
import { DeleteCategory } from '@/application/use-cases/category/DeleteCategory';
import { CategoryPrismaRepository } from '@/infra/prisma/CategoryPrismaRepository';
import { CategoryController } from '@/infra/http/express/controllers/CategoryController';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { categoryValidations } from './validations/category.validation';
import { FindActiveCategories } from '@/application/use-cases/category/FindActiveCategories';
import { requireMaster } from '../middlewares/authorizationMiddleware';

const categoryRepository = new CategoryPrismaRepository();

const createCategoryUseCase = new CreateCategory(categoryRepository);
const findAllCategoriesUseCase = new FindAllCategories(categoryRepository);
const findByIdCategoryUseCase = new FindByIdCategory(categoryRepository);
const findActiveCategoriesUseCase = new FindActiveCategories(categoryRepository);
const updateCategoryUseCase = new UpdateCategory(categoryRepository);
const deleteCategoryUseCase = new DeleteCategory(categoryRepository);

const categoryController = new CategoryController(
  createCategoryUseCase,
  findAllCategoriesUseCase,
  findByIdCategoryUseCase,
  findActiveCategoriesUseCase,
  updateCategoryUseCase,
  deleteCategoryUseCase
);

const router = Router();

router.use(authMiddleware);

router.post('/', requireMaster, validateRequest(categoryValidations.create), (req, res) =>
  categoryController.create(req, res)
);
router.get('/', requireMaster, validateRequest(categoryValidations.findAll), (req, res) => categoryController.findAll(req, res));
router.get('/active', (req, res) => categoryController.findActive(req, res));
router.put('/:id', requireMaster, validateRequest(categoryValidations.update), (req, res) =>
  categoryController.update(req, res)
);
router.delete('/:id', requireMaster, (req, res) =>
  categoryController.delete(req, res)
);

export { router as categoryRoutes };
