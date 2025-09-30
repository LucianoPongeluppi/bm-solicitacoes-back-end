import { Router } from 'express';
import { CreateCropType } from '@/application/use-cases/cropType/CreateCropType';
import { FindAllCropTypes } from '@/application/use-cases/cropType/FindAllCropTypes';
import { FindByIdCropType } from '@/application/use-cases/cropType/FindByIdCropType';
import { UpdateCropType } from '@/application/use-cases/cropType/UpdateCropType';
import { DeleteCropType } from '@/application/use-cases/cropType/DeleteCropType';
import { CropTypePrismaRepository } from '@/infra/prisma/CropTypePrismaRepository';
import { CropTypeController } from '@/infra/http/express/controllers/CropTypeController';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { requireMaster } from '@/infra/http/express/middlewares/authorizationMiddleware';
import { cropTypeValidations } from './validations/cropType.validation';
import { FindActiveCropTypes } from '@/application/use-cases/cropType/FindActiveCropTypes';

const cropTypeRepository = new CropTypePrismaRepository();

const createCropTypeUseCase = new CreateCropType(cropTypeRepository);
const findAllCropTypesUseCase = new FindAllCropTypes(cropTypeRepository);
const findByIdCropTypeUseCase = new FindByIdCropType(cropTypeRepository);
const findActiveCropTypesUseCase = new FindActiveCropTypes(cropTypeRepository);
const updateCropTypeUseCase = new UpdateCropType(cropTypeRepository);
const deleteCropTypeUseCase = new DeleteCropType(cropTypeRepository);

const cropTypeController = new CropTypeController(
  createCropTypeUseCase,
  findAllCropTypesUseCase,
  findByIdCropTypeUseCase,
  findActiveCropTypesUseCase,
  updateCropTypeUseCase,
  deleteCropTypeUseCase
);

const router = Router();

router.use(authMiddleware);

router.post('/', requireMaster, validateRequest(cropTypeValidations.create), (req, res) =>
  cropTypeController.create(req, res)
);
router.get('/', requireMaster, validateRequest(cropTypeValidations.findAll), (req, res) => cropTypeController.findAll(req, res));
router.get('/active', (req, res) => cropTypeController.findActive(req, res));
router.put('/:id', requireMaster, validateRequest(cropTypeValidations.update), (req, res) =>
  cropTypeController.update(req, res)
);
router.delete('/:id', requireMaster, (req, res) =>
  cropTypeController.delete(req, res)
);

export { router as cropTypeRoutes };
