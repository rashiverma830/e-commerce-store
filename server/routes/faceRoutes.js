import express from 'express';
import { replaceFace } from '../controllers/faceController.js';

const router = express.Router();

// POST /api/face/replace - Automatically replaces model face with user selfie
router.post('/replace', replaceFace);

export default router;
