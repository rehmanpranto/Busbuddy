import express from 'express';
import {
  getRoutes,
  getRoute,
  getNextBus
} from '../controllers/routeController.js';

const router = express.Router();

router.get('/', getRoutes);
router.get('/:id', getRoute);
router.get('/:id/next-bus', getNextBus);

export default router;
