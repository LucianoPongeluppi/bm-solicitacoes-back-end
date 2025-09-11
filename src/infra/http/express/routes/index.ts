import { Router } from 'express';
import authRoutes from './authRoutes';
import citizenRoutes from './citizenRoutes';
import userRoutes from './userRoutes';
// import siteRoutes from './siteRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/citizens', citizenRoutes);
router.use('/users', userRoutes);
// router.use('/sites', siteRoutes);

export { router };
