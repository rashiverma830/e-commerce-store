import express from 'express';
import { createCheckoutSession } from '../controllers/stripeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/create-checkout-session').post(protect, createCheckoutSession);

export default router;
