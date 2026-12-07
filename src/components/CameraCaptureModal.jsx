import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Camera, RefreshCw, X, Check, AlertCircle, Upload, SwitchCamera } from 'lucide-react';

/**
 * CameraCaptureModal
 * Live camera selfie capture with real-time video stream, oval face guide,
 * switch camera, snapshot canvas extraction, retake, and permission error handling.
 */
export function CameraCaptureModal({ isOpen, onClose, onCapture, onUploadFallback }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [hasPermission, setHasPermission] = useState(null); // null = unknown, true, false
  const [errorMessage, setErrorMessage] = useState('');
  const [facingMode, setFacingMode] = useState('user'); // 'user' or 'environment'
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [devices, setDevices] = useState([]);

  // Stop camera tracks cleanly
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (_) {}
      });
      streamRef.current = null;
    }
  }, []);

  // Start camera stream
  const startCamera = useCallback(async (mode = facingMode) => {
    stopStream();
    setErrorMessage('');
    setHasPermission(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setHasPermission(false);
      setErrorMessage('Camera access is not supported by your browser or environment.');
      return;
    }

    try {
      const constraints = {
        video: {
          facingMode: mode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }

      setHasPermission(true);

      // Check available video devices for switch camera button
      try {
        const deviceList = await navigator.mediaDevices.enumerateDevices();
        const videoDevs = deviceList.filter((d) => d.kind === 'videoinput');
        setDevices(videoDevs);
      } catch (_) {}

    } catch (err) {
      console.error('Camera access error:', err);
      setHasPermission(false);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setErrorMessage('Camera permission was denied. Please allow camera access in your browser settings.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setErrorMessage('No camera device was detected on your system.');
      } else {
        setErrorMessage(err.message || 'Unable to access your camera.');
      }
    }
  }, [facingMode, stopStream]);

  // Lifecycle when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setCapturedPhoto(null);
      startCamera();
    } else {
      stopStream();
      setCapturedPhoto(null);
    }

    return () => {
      stopStream();
    };
  }, [isOpen, startCamera, stopStream]);

  // Switch between front/back camera if supported
  const handleToggleFacingMode = () => {
    const nextMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  // Capture current frame from video onto Canvas
  const handleCaptureFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    const vWidth = video.videoWidth || 1280;
    const vHeight = video.videoHeight || 720;

    canvas.width = vWidth;
    canvas.height = vHeight;

    const ctx = canvas.getContext('2d');
    
    // If front camera, mirror image so preview matches user's natural reflection
    if (facingMode === 'user') {
      ctx.translate(vWidth, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, vWidth, vHeight);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    setCapturedPhoto(dataUrl);
  };

  // Retake photo
  const handleRetake = () => {
    setCapturedPhoto(null);
  };

  // Confirm photo and hand off to parent
  const handleConfirmPhoto = () => {
    if (capturedPhoto) {
      stopStream();
      onCapture(capturedPhoto);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-neutral-950 text-white rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
              <Camera size={16} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">Live Selfie Camera</h3>
              <p className="text-[11px] text-neutral-400">Position your face inside the guide</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Viewport Area */}
        <div className="relative aspect-[4/3] sm:aspect-[4/3] bg-neutral-900 overflow-hidden flex items-center justify-center">
          {/* Live Video */}
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-cover transition-opacity ${
              facingMode === 'user' ? 'scale-x-[-1]' : ''
            } ${capturedPhoto ? 'hidden' : 'block'}`}
          />

          {/* Captured Preview */}
          {capturedPhoto && (
            <img
              src={capturedPhoto}
              alt="Captured selfie preview"
              className="w-full h-full object-cover animate-in fade-in duration-150"
            />
          )}

          {/* Hidden Canvas for Frame Capture */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Oval Face Guide Overlay (Active during live stream) */}
          {!capturedPhoto && hasPermission === true && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-64 sm:w-56 sm:h-72 border-2 border-dashed border-white/50 rounded-[50%] shadow-[0_0_0_9999px_rgba(0,0,0,0.38)] flex items-center justify-center">
                <span className="text-[11px] font-medium text-white/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs">
                  Center Face Here
                </span>
              </div>
            </div>
          )}

          {/* Camera Permission Loading State */}
          {hasPermission === null && !capturedPhoto && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950 p-6 text-center">
              <RefreshCw size={28} className="animate-spin text-neutral-400" />
              <p className="text-xs text-neutral-300">Requesting camera access...</p>
            </div>
          )}

          {/* Camera Error State */}
          {hasPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950 p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mb-1">
                <AlertCircle size={24} />
              </div>
              <h4 className="text-sm font-bold text-white">Camera Unavailable</h4>
              <p className="text-xs text-neutral-400 max-w-xs">{errorMessage}</p>
              <div className="flex gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={() => startCamera()}
                  className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Retry Camera
                </button>
                {onUploadFallback && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onUploadFallback();
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Upload size={13} />
                    <span>Upload Photo</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Control Bar */}
        <div className="px-5 py-4 border-t border-neutral-800/80 bg-neutral-950 flex items-center justify-between">
          {!capturedPhoto ? (
            <>
              {/* Switch Camera Button (If multiple devices or mobile) */}
              {devices.length > 1 ? (
                <button
                  type="button"
                  onClick={handleToggleFacingMode}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-medium transition-colors cursor-pointer"
                  title="Switch Camera"
                >
                  <SwitchCamera size={14} />
                  <span className="hidden sm:inline">Flip</span>
                </button>
              ) : (
                <div className="w-16" />
              )}

              {/* Shutter Button */}
              <button
                type="button"
                disabled={hasPermission !== true}
                onClick={handleCaptureFrame}
                className="w-14 h-14 rounded-full border-4 border-white/30 p-1 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer bg-transparent"
                title="Capture Photo"
              >
                <div className="w-full h-full rounded-full bg-white shadow-md" />
              </button>

              {/* Cancel Button */}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-neutral-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              {/* Retake Button */}
              <button
                type="button"
                onClick={handleRetake}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw size={13} />
                <span>Retake</span>
              </button>

              {/* Use Photo Button */}
              <button
                type="button"
                onClick={handleConfirmPhoto}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                <Check size={14} />
                <span>Use This Photo</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CameraCaptureModal;
