import express from 'express';
import {
  getSchedulesByRouteId,
  getTodaySchedulesForUser,
  getCountdown
} from '../controllers/scheduleController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/route/:routeId', getSchedulesByRouteId);
router.get('/today', protect, getTodaySchedulesForUser);
router.get('/countdown', protect, getCountdown);

export default router;
