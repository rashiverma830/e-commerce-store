import express from 'express';
import { generate3DFace, getJobStatus } from '../controllers/face3dController.js';

const router = express.Router();

// POST /api/face3d/generate - Generates genuine 3D Face Mesh GLB from selfie
router.post('/generate', generate3DFace);

// GET /api/face3d/jobs/:jobId - Check generation status
router.get('/jobs/:jobId', getJobStatus);

export default router;
