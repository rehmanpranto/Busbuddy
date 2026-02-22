import express from 'express';
import {
  getProfile,
  updateProfile,
  addRoute,
  removeRoute,
  getMySchedules
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/my-schedules', getMySchedules);
router.post('/routes/:routeId', addRoute);
router.delete('/routes/:routeId', removeRoute);

export default router;
