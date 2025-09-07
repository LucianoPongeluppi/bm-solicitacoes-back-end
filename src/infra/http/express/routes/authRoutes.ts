import { Router } from 'express';

import { AuthController } from '@/infra/http/express/controllers/AuthController';

const router = Router();

router.post('/login', AuthController.login);

export default router;
