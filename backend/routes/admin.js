import express from 'express';
import {
  getAllAdminRoutes,
  createNewRoute,
  updateExistingRoute,
  deleteExistingRoute,
  getRouteStatistics,
  getAllStudents,
  getDashboardStats,
  createOrUpdateScheduleHandler
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/stats', getDashboardStats);
router.get('/routes', getAllAdminRoutes);
router.post('/routes', createNewRoute);
router.get('/routes/:id', getRouteStatistics);
router.put('/routes/:id', updateExistingRoute);
router.delete('/routes/:id', deleteExistingRoute);
router.get('/students', getAllStudents);
router.post('/schedules', createOrUpdateScheduleHandler);

export default router;
