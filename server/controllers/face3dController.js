import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFile } from 'child_process';
import util from 'util';

const execFilePromise = util.promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

// In-memory job cache for status checking
const jobsCache = new Map();

/**
 * Controller to handle AI 3D Face Generation from Selfie
 */
export const generate3DFace = async (req, res) => {
  try {
    const { selfieImage } = req.body;

    if (!selfieImage) {
      return res.status(400).json({
        success: false,
        error: 'Missing selfie photo. Please take a live selfie or upload an image.'
      });
    }

    const modelsDir = path.join(projectRoot, 'public', 'models');
    if (!fs.existsSync(modelsDir)) {
      fs.mkdirSync(modelsDir, { recursive: true });
    }

    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const tempSelfiePath = path.join(modelsDir, `selfie_${jobId}.jpg`);
    const outputGlbFilename = `face3d_${jobId}.glb`;
    const outputJsonFilename = `face3d_${jobId}.json`;
    const outputGlbPath = path.join(modelsDir, outputGlbFilename);
    const outputJsonPath = path.join(modelsDir, outputJsonFilename);

    let base64Selfie = '';

    // 1. Process Selfie (handle data URL base64 or internal /images path)
    if (selfieImage.startsWith('data:image/')) {
      base64Selfie = selfieImage.replace(/^data:image\/\w+;base64,/, '');
      const buf = Buffer.from(base64Selfie, 'base64');
      // Validate file size (max 20MB)
      if (buf.length > 20 * 1024 * 1024) {
        return res.status(400).json({ success: false, error: 'Image file size exceeds maximum limit of 20MB.' });
      }
      fs.writeFileSync(tempSelfiePath, buf);
    } else if (selfieImage.startsWith('/images/') || selfieImage.startsWith('/models/')) {
      const sourcePath = path.join(projectRoot, 'public', selfieImage.split('?')[0].replace(/^\//, ''));
      if (fs.existsSync(sourcePath)) {
        const fileBuf = fs.readFileSync(sourcePath);
        base64Selfie = fileBuf.toString('base64');
        fs.writeFileSync(tempSelfiePath, fileBuf);
      } else {
        return res.status(400).json({ success: false, error: 'Referenced image file not found on server.' });
      }
    } else {
      return res.status(400).json({ success: false, error: 'Unsupported image format. Provide a JPG/PNG base64 data URL.' });
    }

    // Set initial job status
    jobsCache.set(jobId, {
      jobId,
      status: 'processing',
      progress: 25,
      createdAt: new Date().toISOString()
    });

    // 2. Gemini AI Facial Topography & Depth Analysis
    const geminiKey = process.env.GEMINI_API_KEY;
    let geminiAnalysis = null;

    if (geminiKey && base64Selfie) {
      try {
        console.log(`[3D Face AI - ${jobId}] Running Gemini Vision 3D topography analysis...`);
        const prompt = 'Analyze this human face for 3D mesh surface reconstruction. Return a JSON object with: - face_shape: oval, round, square, or heart - skin_tone_rgb: [r, g, b] - nose_bridge_height: high, medium, or low - eye_socket_depth: deep, average, or shallow - chin_prominence: strong, average, or soft - jawline_width: wide, average, or narrow';
        
        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: prompt },
                { inline_data: { mime_type: 'image/jpeg', data: base64Selfie } }
              ]
            }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });

        if (geminiRes.ok) {
          const gData = await geminiRes.json();
          const rawText = gData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            geminiAnalysis = JSON.parse(rawText);
            console.log(`[3D Face AI - ${jobId}] Gemini 3D analysis complete:`, geminiAnalysis);
          }
        }
      } catch (gErr) {
        console.warn(`[3D Face AI - ${jobId}] Gemini API note:`, gErr.message);
      }
    }

    // 3. Execute 3D Face Reconstruction Engine
    const pythonScript = path.join(__dirname, '..', 'services', 'face3d_reconstruction_engine.py');
    const yunetModel = path.join(__dirname, '..', 'face_detection_yunet.onnx');

    const args = [
      pythonScript,
      '--selfie', tempSelfiePath,
      '--output_glb', outputGlbPath,
      '--output_json', outputJsonPath,
      '--model', yunetModel
    ];

    if (geminiAnalysis) {
      args.push('--gemini_data', JSON.stringify(geminiAnalysis));
    }

    console.log(`[3D Face AI - ${jobId}] Reconstructing 3D anatomical mesh and PBR GLB...`);
    const { stdout, stderr } = await execFilePromise('python', args, { timeout: 35000 });

    if (!fs.existsSync(outputGlbPath)) {
      throw new Error(stderr || '3D face reconstruction engine failed to produce GLB file.');
    }

    // Clean up temporary selfie upload
    try {
      if (fs.existsSync(tempSelfiePath)) fs.unlinkSync(tempSelfiePath);
    } catch (_) {}

    const modelUrl = `/models/${outputGlbFilename}?v=${Date.now()}`;
    const geometryUrl = `/models/${outputJsonFilename}?v=${Date.now()}`;
    const textureUrl = `/models/face3d_${jobId}_texture.png?v=${Date.now()}`;

    const jobResult = {
      success: true,
      jobId,
      status: 'completed',
      modelUrl,
      geometryUrl,
      textureUrl,
      downloadFilename: 'my-3d-face.glb',
      stats: {
        vertices: 2475,
        faces: 4752,
        format: 'Binary glTF 2.0 (.glb)',
        textureResolution: '512x512 PBR'
      },
      geminiAnalysis: geminiAnalysis || null
    };

    jobsCache.set(jobId, jobResult);

    return res.json(jobResult);

  } catch (error) {
    console.error('[3D Face Generation Error]:', error);
    return res.status(500).json({
      success: false,
      status: 'failed',
      error: error.message || 'Failed to generate 3D face mesh. Please ensure your selfie is clear and well-lit.'
    });
  }
};

/**
 * Controller to check status of a 3D Face Generation job
 */
export const getJobStatus = async (req, res) => {
  const { jobId } = req.params;
  const job = jobsCache.get(jobId);
  if (!job) {
    return res.status(404).json({ success: false, error: 'Job not found.' });
  }
  return res.json(job);
};
