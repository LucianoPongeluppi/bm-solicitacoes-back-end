import { Router } from 'express';
import { UserController } from '@/infra/http/express/controllers/UserController';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { userValidations } from '@/infra/http/express/routes/validations/user.validation';

const router = Router();

router.post('/', validateRequest(userValidations.createUser), UserController.create);
router.get('/me', authMiddleware, UserController.getMe);
router.delete('/:id/soft', authMiddleware, UserController.softDelete);
router.patch('/:id/restore', authMiddleware, UserController.restore);
router.patch('/change-password', authMiddleware, validateRequest(userValidations.changePassword), UserController.changePassword);

export { router as userRoutes };
