import express from 'express';
import { getDarshans, createDarshan, updateDarshan, deleteDarshan } from '../controllers/darshanController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getDarshans)
  .post(protect, createDarshan);

router.route('/:id')
  .put(protect, updateDarshan)
  .delete(protect, deleteDarshan);

export default router;
