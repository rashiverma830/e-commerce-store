import express from 'express';
import { getAnalytics } from '../controllers/adminController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/analytics').get(protect, admin, getAnalytics);

export default router;
