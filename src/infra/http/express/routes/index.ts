import { Router } from 'express';
import { authRoutes } from './authRoutes';
import { citizenRoutes } from './citizenRoutes';
import { userRoutes } from './userRoutes';
import { siteRoutes } from './siteRoutes';
import { categoryRoutes } from './categoryRoutes';
import { cropTypeRoutes } from './cropTypeRoutes';
import { requestRoutes } from './requestRoutes';
import { plantationRoutes } from './plantationRoutes';
import { termRoutes } from './termRoutes';
import { dashboardRoutes } from './dashboardRoutes';
import { harvestRoutes } from './harvestRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/citizens', citizenRoutes);
router.use('/crop-types', cropTypeRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/plantations', plantationRoutes);
router.use('/harvests', harvestRoutes);
router.use('/requests', requestRoutes);
router.use('/sites', siteRoutes);
router.use('/terms', termRoutes);
router.use('/users', userRoutes);

export { router };
