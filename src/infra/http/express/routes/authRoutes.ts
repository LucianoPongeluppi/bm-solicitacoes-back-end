import { Router } from 'express';
import { AuthController } from '@/infra/http/express/controllers/AuthController';
import { validateRequest } from '../middlewares/validateRequest';
import { authValidations } from './validations/auth.validation';

const router = Router();

router.post('/login', validateRequest(authValidations.authentication), AuthController.login);
router.post('/refresh-token', validateRequest(authValidations.refreshToken), AuthController.refreshToken);
router.post('/logout', AuthController.logout);
router.post('/forgot-password', validateRequest(authValidations.forgotPassword), AuthController.forgotPassword);
router.post('/reset-password', validateRequest(authValidations.resetPassword), AuthController.resetPassword);

export { router as authRoutes };
