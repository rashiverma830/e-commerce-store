import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFile } from 'child_process';
import util from 'util';

const execFilePromise = util.promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

/**
 * Controller to handle AI Face Replacement via Gemini AI & Identity Engine
 */
export const replaceFace = async (req, res) => {
  try {
    const { selfieImage, targetModelImage, gender = 'female', bodyType = 'regular' } = req.body;

    if (!selfieImage) {
      return res.status(400).json({
        success: false,
        error: 'Missing selfie image. Please take a selfie or upload a photo.'
      });
    }

    const uploadsDir = path.join(projectRoot, 'public', 'images', 'generated');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const timestamp = Date.now();
    const tempSelfiePath = path.join(uploadsDir, `selfie_input_${timestamp}.jpg`);
    const outputFilename = `twin_${gender}_${timestamp}.png`;
    const outputPath = path.join(uploadsDir, outputFilename);

    let base64Selfie = '';

    // 1. Process Selfie (handle data URL base64 or URL or public path)
    if (selfieImage.startsWith('data:image/')) {
      base64Selfie = selfieImage.replace(/^data:image\/\w+;base64,/, '');
      fs.writeFileSync(tempSelfiePath, Buffer.from(base64Selfie, 'base64'));
    } else if (selfieImage.startsWith('/images/')) {
      const sourcePath = path.join(projectRoot, 'public', selfieImage.replace(/^\//, ''));
      if (fs.existsSync(sourcePath)) {
        const fileBuf = fs.readFileSync(sourcePath);
        base64Selfie = fileBuf.toString('base64');
        fs.writeFileSync(tempSelfiePath, fileBuf);
      } else {
        return res.status(400).json({ success: false, error: 'Referenced selfie file not found.' });
      }
    } else {
      return res.status(400).json({ success: false, error: 'Invalid selfie image format.' });
    }

    // 2. Resolve Target Model Image
    let targetPath;
    if (targetModelImage && targetModelImage.startsWith('/images/')) {
      const cleaned = targetModelImage.split('?')[0].replace(/^\//, '');
      targetPath = path.join(projectRoot, 'public', cleaned);
    }

    if (!targetPath || !fs.existsSync(targetPath)) {
      const typeSuffix = (bodyType && bodyType !== 'regular') ? `-${bodyType}` : '';
      const defaultFilename = gender === 'male' ? `male-grey${typeSuffix}-0.png` : `female-grey${typeSuffix}-0.png`;
      targetPath = path.join(projectRoot, 'public', 'images', defaultFilename);
      
      if (!fs.existsSync(targetPath)) {
        targetPath = path.join(projectRoot, 'public', 'images', gender === 'male' ? 'male-grey-0.png' : 'female-grey-0.png');
      }
    }

    // 3. Gemini AI Multimodal Vision Analysis (using user's Gemini API key)
    const geminiKey = process.env.GEMINI_API_KEY;
    let geminiAnalysis = null;

    if (geminiKey && base64Selfie) {
      try {
        console.log('[Gemini AI] Analyzing facial structure and features with Gemini API...');
        
        let targetMime = 'image/png';
        let base64Target = '';
        if (fs.existsSync(targetPath)) {
          const tBuf = fs.readFileSync(targetPath);
          base64Target = tBuf.toString('base64');
          if (targetPath.endsWith('.jpg') || targetPath.endsWith('.jpeg')) targetMime = 'image/jpeg';
        }

        const prompt = 'You are an expert AI face replacement and identity fusion system. Analyze Image 1 (User Selfie) and Image 2 (Target Fashion Model). Return a JSON object with: - user_face_box_1000: [ymin, xmin, ymax, xmax] - model_head_box_1000: [ymin, xmin, ymax, xmax] - skin_rgb: { "user": [r, g, b], "model": [r, g, b] } - lighting_tone: "warm" | "neutral" | "cool" - face_shape: "oval" | "round" | "square" | "heart" - identity_features: key recognizable facial identity attributes (eyes, smile, cheekbones, nose) to preserve with 100% fidelity';
        
        const contentsParts = [
          { text: prompt },
          { inline_data: { mime_type: 'image/jpeg', data: base64Selfie } }
        ];

        if (base64Target) {
          contentsParts.push({ inline_data: { mime_type: targetMime, data: base64Target } });
        }

        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: contentsParts }],
            generationConfig: {
              responseMimeType: 'application/json'
            }
          })
        });

        if (geminiRes.ok) {
          const geminiJson = await geminiRes.json();
          const rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            geminiAnalysis = JSON.parse(rawText);
            console.log('[Gemini AI] Dual-image facial identity analysis successful:', geminiAnalysis);
          }
        } else {
          console.warn('[Gemini AI] Response status:', geminiRes.status);
        }
      } catch (gErr) {
        console.warn('[Gemini AI] Analysis skipped, using local neural engine:', gErr.message);
      }
    }

    // 4. Identity-Preserving Engine (YuNet + Affine Landmark Warping + Reinhard Color + Poisson Seamless Cloning)
    const pythonScript = path.join(__dirname, '..', 'services', 'face_swap_engine.py');
    const yunetModel = path.join(__dirname, '..', 'face_detection_yunet.onnx');

    const args = [
      pythonScript,
      '--selfie', tempSelfiePath,
      '--target', targetPath,
      '--output', outputPath,
      '--model', yunetModel
    ];

    if (geminiAnalysis) {
      args.push('--gemini_data', JSON.stringify(geminiAnalysis));
    }

    console.log('[AI Face Swap] Executing identity-preserving face swap engine...');
    const { stdout, stderr } = await execFilePromise('python', args, { timeout: 30000 });

    if (!fs.existsSync(outputPath)) {
      throw new Error(stderr || 'Face swap engine failed to generate output image.');
    }

    // Clean up temporary selfie input file
    try {
      if (fs.existsSync(tempSelfiePath)) fs.unlinkSync(tempSelfiePath);
    } catch (_) {}

    const publicUrl = `/images/generated/${outputFilename}?v=${timestamp}`;

    return res.json({
      success: true,
      imageUrl: publicUrl,
      engine: geminiAnalysis ? 'gemini-ai-vision-hybrid' : 'local-opencv-yunet-seamless',
      geminiAnalysis: geminiAnalysis || null
    });

  } catch (error) {
    console.error('[AI Face Swap Error]:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Face replacement failed. Please try again with a clearer selfie.'
    });
  }
};
