import { Router } from 'express';
import { AuthController } from '@/infra/http/express/controllers/AuthController';

const router = Router();

router.post('/login', AuthController.login);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/logout', AuthController.logout);

export default router;
