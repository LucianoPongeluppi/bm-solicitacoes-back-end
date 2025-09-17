import { Router } from 'express';
import { authRoutes } from './authRoutes';
import { citizenRoutes } from './citizenRoutes';
import { userRoutes } from './userRoutes';
import { siteRoutes } from './siteRoutes';
import { categoryRoutes } from './categoryRoutes';
import { cropTypeRoutes } from './cropTypeRoutes';
import { requestRoutes } from './requestRoutes';
import { plantationRoutes } from './plantationRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/citizens', citizenRoutes);
router.use('/crop-types', cropTypeRoutes);
router.use('/plantations', plantationRoutes);
router.use('/requests', requestRoutes);
router.use('/sites', siteRoutes);
router.use('/users', userRoutes);

export { router };
