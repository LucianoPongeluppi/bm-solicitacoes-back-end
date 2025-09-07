import { Router } from 'express';

import { UserController } from '@/infra/http/express/controllers/UserController';
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';

const router = Router();

router.post('/', UserController.create);
router.get('/me', authMiddleware, (req, res) => {
  return res.json({ user: (req as any).user });
});

export default router;
