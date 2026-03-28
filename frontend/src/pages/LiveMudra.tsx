import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const API = "http://127.0.0.1:8001";

interface Prediction {
  label: string;
  confidence: number;
  meaning?: string;
  is_valid?: boolean;
  warning?: string;
}

export default function LiveMudra() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCaptureTime, setLastCaptureTime] = useState(0);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsStreaming(true);
      }
    } catch (err) {
      setError("Failed to access camera. Please ensure camera permissions are granted.");
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsStreaming(false);
    setPrediction(null);
  };

  const captureAndPredict = useCallback(async () => {
    // Prevent multiple captures in quick succession (minimum 1 second gap)
    const now = Date.now();
    if (now - lastCaptureTime < 1000 || isLoading) return;
    
    if (!videoRef.current || !canvasRef.current || !isStreaming) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    setLastCaptureTime(now);
    
    canvas.toBlob(async (blob) => {
      if (!blob) return;

      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("file", blob, "frame.jpg");

        const response = await axios.post(`${API}/predict/mudra`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
          timeout: 10000, // 10 second timeout
        });

        setPrediction(response.data);
      } catch (err: any) {
        console.error("Prediction error:", err);
        if (err.code === 'ECONNABORTED') {
          setError("Prediction timed out. Please try again.");
        }
      } finally {
        setIsLoading(false);
      }
    }, "image/jpeg", 0.8); // Compress to 80% quality for faster upload
  }, [isStreaming, isLoading, lastCaptureTime]);

  // Auto-capture every 3 seconds when streaming
  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    if (isStreaming) {
      // Capture every 3 seconds (reduced from 10)
      intervalId = setInterval(() => {
        captureAndPredict();
      }, 3000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isStreaming, captureAndPredict]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(139, 69, 19, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(218, 165, 32, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(75, 0, 130, 0.08) 0%, transparent 70%),
          url('/images/dance1.jpeg')
        `,
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      {/* Decorative Mandala Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 opacity-10">
          <svg width="200" height="200" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            <circle cx="50" cy="50" r="25" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            {[...Array(8)].map((_, i) => (
              <line key={i} x1="50" y1="50" x2="50" y2="5" stroke="#DAA520" strokeWidth="0.5" transform={`rotate(${i * 45} 50 50)`}/>
            ))}
          </svg>
        </div>
        <div className="absolute bottom-10 right-10 opacity-10">
          <svg width="250" height="250" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            <circle cx="50" cy="50" r="25" fill="none" stroke="#DAA520" strokeWidth="0.5"/>
            {[...Array(12)].map((_, i) => (
              <line key={i} x1="50" y1="50" x2="50" y2="5" stroke="#DAA520" strokeWidth="0.5" transform={`rotate(${i * 30} 50 50)`}/>
            ))}
          </svg>
        </div>
      </div>

      {/* Traditional Border Decorations */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Traditional Header */}
        <div className="text-center mb-8">
          <div className="inline-block relative">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>
            <h1 className="text-4xl font-bold text-orange-600 text-center px-8 py-2" style={{ 
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              fontFamily: 'serif'
            }}>
              Live Mudra Recognition
            </h1>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>
          </div>
          <p className="text-orange-700/70 mt-2 text-lg font-light">Hand Gesture Detection</p>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-4 text-center backdrop-blur-sm">
            {error}
          </div>
        )}

        <div className="flex gap-6 justify-center items-start flex-wrap">
          {/* Camera Section with Traditional Frame */}
          <div className="relative group">
            {/* Traditional Corner Decorations */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400 rounded-tl-lg"></div>
            <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400 rounded-tr-lg"></div>
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400 rounded-bl-lg"></div>
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400 rounded-br-lg"></div>
            
            <div className="bg-black/60 rounded-xl p-4 backdrop-blur-md border border-amber-500/20 shadow-2xl">
              <div className="relative rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  className="rounded-lg w-[640px] h-[480px] object-cover"
                  playsInline
                  muted
                />
                <canvas ref={canvasRef} className="hidden" />
                
                {/* Diagonal Pattern Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-10" 
                  style={{
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(218, 165, 32, 0.3) 10px, rgba(218, 165, 32, 0.3) 20px)`
                  }}
                ></div>
              </div>

              <div className="mt-4 flex justify-center gap-4 flex-wrap">
                {!isStreaming ? (
                  <button
                    onClick={startCamera}
                    className="px-8 py-3 bg-gradient-to-r from-green-700 to-green-600 hover:from-green-600 hover:to-green-500 text-orange-50 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg border border-green-500/30"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Start Camera
                    </span>
                  </button>
                ) : (
                  <>
                    {/* Manual Capture Button */}
                    <button
                      onClick={captureAndPredict}
                      disabled={isLoading}
                      className="px-8 py-3 bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-orange-50 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg border border-blue-500/30 disabled:opacity-50"
                    >
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {isLoading ? "Capturing..." : "Capture Now"}
                      </span>
                    </button>
                    
                    <button
                      onClick={stopCamera}
                      className="px-8 py-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-orange-50 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg border border-red-500/30"
                    >
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                        </svg>
                        Stop Camera
                      </span>
                    </button>
                  </>
                )}
              </div>
              
              {/* Auto-capture status */}
              {isStreaming && (
                <div className="mt-2 text-center text-orange-200/60 text-sm">
                  Auto-capturing every 3 seconds • Click "Capture Now" for instant prediction
                </div>
              )}
            </div>
          </div>

          {/* Prediction Side Panel with Traditional Design */}
          <div className="w-80 relative">
            {/* Traditional Side Border */}
            <div className="absolute left-0 top-4 bottom-4 w-1 bg-gradient-to-b from-transparent via-orange-600 to-transparent"></div>
            
            <div className="bg-gradient-to-br from-orange-900/80 to-amber-900/80 rounded-xl p-6 backdrop-blur-md border border-orange-500/30 shadow-2xl">
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-orange-100" style={{ fontFamily: 'serif' }}>
                  Prediction
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent mx-auto mt-2"></div>
              </div>

              {!isStreaming ? (
                <p className="text-orange-200/60 text-center py-8 italic">
                  Start the camera to begin predictions
                </p>
              ) : isLoading ? (
                <div className="flex flex-col items-center justify-center py-8">
                  <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-400"></div>
                    <div className="absolute inset-2 animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400" style={{animationDirection: 'reverse'}}></div>
                  </div>
                  <p className="text-orange-200/70 mt-4 text-sm">Analyzing hand gesture...</p>
                </div>
              ) : prediction ? (
                <div className="space-y-4">
                  {/* Show warning if prediction seems wrong */}
                  {!prediction.is_valid && prediction.warning && (
                    <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-3 rounded-lg text-sm">
                      ⚠️ {prediction.warning}
                    </div>
                  )}
                  <div className="bg-gradient-to-r from-orange-800/50 to-amber-800/50 rounded-lg p-4 border border-orange-500/30">
                    <p className="text-orange-200/70 text-sm mb-1">Detected Mudra</p>
                    <p className="text-3xl font-bold text-orange-50 text-center" style={{ fontFamily: 'serif' }}>
                      {prediction.label}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-800/50 to-amber-800/50 rounded-lg p-4 border border-orange-500/30">
                    <p className="text-orange-200/70 text-sm mb-2">Confidence</p>
                    <div className="flex items-center gap-3">
                      <p className="text-2xl font-bold text-green-400">
                        {prediction.confidence}%
                      </p>
                      <div className="flex-1 h-3 bg-gray-700/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-500"
                          style={{ width: `${prediction.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  {prediction.meaning && (
                    <div className="bg-gradient-to-r from-orange-800/50 to-amber-800/50 rounded-lg p-4 border border-orange-500/30">
                      <p className="text-orange-200/70 text-sm mb-2">Meaning</p>
                      <p className="text-orange-100 text-center italic">{prediction.meaning}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-orange-200/60 text-center py-8 italic">
                  Click "Capture Now" or wait for auto-capture
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

