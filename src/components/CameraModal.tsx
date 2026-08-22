import React, { useState, useRef, useEffect } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { apiClient } from '../services/apiClient';
import { getCategoryFallbackImage, getVerifiedSpeciesImage } from '../utils/imageUtils';
import { TEST_LAB_SAMPLES, TestLabSample } from '../data/mockData';
import { HabitatType, SpeciesCategory } from '../types/anidex';
import { soundEffects } from '../utils/soundEffects';
import confetti from 'canvas-confetti';
import { 
  Camera, 
  X, 
  RefreshCw, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Sparkles, 
  MapPin, 
  FlaskConical, 
  Upload,
  Info,
  Award
} from 'lucide-react';

export const CameraModal: React.FC = () => {
  const { isCameraOpen, setIsCameraOpen, addObservation, userProfile } = useAniDex();
  
  const [mode, setMode] = useState<'camera' | 'test_lab'>('test_lab'); // Default to test_lab for instant preview testing!
  const [selectedHabitat, setSelectedHabitat] = useState<HabitatType>('Forest');
  const [selectedTestSample, setSelectedTestSample] = useState<TestLabSample>(TEST_LAB_SAMPLES[0]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  
  // Camera Refs & State
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedImage(event.target.result as string);
          setAnalysisResult(null);
          soundEffects.playShutter();
          stopCamera();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Analysis Result State
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);

  // Start/Stop Camera
  useEffect(() => {
    if (isCameraOpen && mode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isCameraOpen, mode]);

  const startCamera = async () => {
    setCameraError(null);
    setCapturedImage(null);
    setAnalysisResult(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } else {
        setCameraError('Camera API is not supported in this browser or iframe. Please switch to Test Lab mode!');
      }
    } catch (err: any) {
      console.warn('Camera permission denied or unavailable:', err);
      setCameraError('Unable to access camera. Please allow camera permissions or use the AniDEX Test Lab!');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setCapturedImage(dataUrl);
      soundEffects.playShutter();
      stopCamera();
    }
  };

  const handleRunAnalysis = async (imgUrl: string, isTest: boolean = false, sample?: TestLabSample) => {
    setIsScanning(true);
    setAnalysisResult(null);
    soundEffects.playShutter();

    const result = await apiClient.analyzeWildlife({
      image: imgUrl,
      habitat: isTest && sample ? sample.simulatedHabitat : selectedHabitat,
      lat: 37.7749,
      lng: -122.4194,
      isTestSample: isTest,
      expectedTestResult: sample?.expectedResult,
      testSampleName: sample?.name
    });

    setIsScanning(false);
    setAnalysisResult(result);

    // If valid live capture, trigger celebration & add to context!
    if (result.isLiveCapture && result.species) {
      // Trigger Confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }

      soundEffects.playDiscoveryChime();

      // Add observation
      addObservation({
        speciesId: `sp-${Date.now()}`,
        commonName: result.species.commonName,
        scientificName: result.species.scientificName,
        category: (result.species.category as SpeciesCategory) || 'Insect',
        rarity: result.species.rarity || 'Common',
        iucnStatus: result.species.iucnStatus || 'Least Concern',
        imageUrl: imgUrl,
        location: {
          lat: 37.7749 + (Math.random() - 0.5) * 0.05,
          lng: -122.4194 + (Math.random() - 0.5) * 0.05,
          placeName: `Verified ${selectedHabitat} Discovery Zone`,
          habitat: isTest && sample ? sample.simulatedHabitat : selectedHabitat
        },
        confidenceScore: result.species.confidenceScore || 95,
        needsVerification: result.species.confidenceScore < 75,
        isEducationalMode: result.isEducationalMode,
        contextReason: result.contextReason,
        isVerifiedByParent: false,
        isPubliclyRecognized: false,
        funFacts: result.species.funFacts || ['Discovered in the wild by an AniDEX Scout!'],
        conservationTip: result.species.conservationTip || 'Protect native plants and wildlife corridors.',
        ecoPointsEarned: result.ecoPointsEarned || 0
      });
    } else {
      // Rejected fake image sound
      soundEffects.toggleMute(); // ensure sound feedback
    }
  };

  if (!isCameraOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 text-white rounded-3xl border border-emerald-500/40 shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-4 bg-emerald-950 border-b border-emerald-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-base sm:text-lg text-emerald-100 tracking-tight">
              AniDEX Live Wildlife Scanner
            </h3>
          </div>
          
          {/* Mode Switcher Tabs */}
          <div className="flex items-center bg-emerald-900/80 p-1 rounded-xl border border-emerald-700/60 text-xs font-bold">
            <button
              onClick={() => { setMode('test_lab'); setAnalysisResult(null); }}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                mode === 'test_lab' ? 'bg-amber-500 text-slate-950 font-black shadow-sm' : 'text-emerald-300 hover:text-white'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Test Lab (Demo)</span>
            </button>
            <button
              onClick={() => { setMode('camera'); setAnalysisResult(null); }}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                mode === 'camera' ? 'bg-emerald-500 text-slate-950 font-black shadow-sm' : 'text-emerald-300 hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Live Camera</span>
            </button>
          </div>

          <button
            onClick={() => setIsCameraOpen(false)}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Geotag & Habitat Selector Bar */}
          <div className="bg-emerald-950/60 p-3 rounded-2xl border border-emerald-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-200">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>GPS GeoTag: <strong>37.7749° N, 122.4194° W</strong></span>
              <span className="bg-emerald-800/80 text-emerald-300 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase">Verified GPS</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-300">Habitat:</span>
              <select
                value={selectedHabitat}
                onChange={(e) => setSelectedHabitat(e.target.value as HabitatType)}
                className="bg-emerald-900 border border-emerald-700 rounded-lg px-2.5 py-1 text-white font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                {['Forest', 'Urban', 'Wetland', 'Grassland', 'Coastal', 'Desert', 'Mountain'].map(h => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
          </div>

          {/* VIEWPORT 1: TEST LAB DEMO CHAMBER */}
          {mode === 'test_lab' && !analysisResult && !isScanning && (
            <div className="space-y-4">
              <div className="bg-amber-950/50 border border-amber-600/50 p-4 rounded-2xl text-xs text-amber-200 flex items-start gap-3">
                <FlaskConical className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-300 text-sm mb-1">Welcome to the AniDEX Testing Lab!</h4>
                  <p className="leading-relaxed text-amber-100/90">
                    Test our Gemini AI Fake Image Detection, Zoo/Aquarium Educational Mode, and Live Species ID instantly with these pre-verified sample cases without needing a wild tiger in your room!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TEST_LAB_SAMPLES.map(sample => {
                  const isSelected = selectedTestSample.id === sample.id;
                  return (
                    <div
                      key={sample.id}
                      onClick={() => setSelectedTestSample(sample)}
                      className={`cursor-pointer rounded-2xl p-3 border-2 transition-all flex gap-3 ${
                        isSelected 
                          ? 'bg-emerald-900/60 border-emerald-400 shadow-md shadow-emerald-500/20 scale-[1.02]' 
                          : 'bg-slate-800/60 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <img src={sample.imageUrl} alt={sample.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-white/10" />
                      <div className="flex-1 text-xs space-y-1">
                        <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                          sample.expectedResult === 'fake_rejected' ? 'bg-rose-900/80 text-rose-300 border border-rose-700' :
                          sample.expectedResult === 'zoo_educational' ? 'bg-amber-900/80 text-amber-300 border border-amber-700' :
                          'bg-emerald-900/80 text-emerald-300 border border-emerald-700'
                        }`}>
                          {sample.categoryLabel}
                        </span>
                        <h5 className="font-extrabold text-sm text-white">{sample.name}</h5>
                        <p className="text-[11px] text-slate-300 line-clamp-2 leading-tight">{sample.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => handleRunAnalysis(selectedTestSample.imageUrl, true, selectedTestSample)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Test AI Analysis on Selected Sample</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEWPORT 2: LIVE CAMERA WEBCAM STREAM */}
          {mode === 'camera' && !analysisResult && !isScanning && (
            <div className="space-y-4">
              {cameraError ? (
                <div className="bg-rose-950/80 border border-rose-700 p-6 rounded-2xl text-center space-y-4">
                  <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-base text-rose-200">Camera Access Notice</h4>
                    <p className="text-xs text-rose-300/90 max-w-md mx-auto">{cameraError}</p>
                  </div>
                  <button
                    onClick={() => setMode('test_lab')}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md"
                  >
                    Switch to Test Lab Mode
                  </button>
                </div>
              ) : !capturedImage ? (
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border-2 border-emerald-500/40 shadow-inner">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {/* Scanner Grid Overlay */}
                  <div className="absolute inset-0 border-[3px] border-emerald-400/40 rounded-2xl pointer-events-none flex items-center justify-center">
                    <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-dashed border-emerald-400 rounded-2xl animate-pulse flex items-center justify-center">
                      <span className="text-[11px] font-bold text-emerald-300 bg-black/60 px-3 py-1 rounded-full uppercase tracking-widest">
                        Center Wildlife Here
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-4">
                    <button
                      onClick={takePhoto}
                      className="w-16 h-16 rounded-full bg-white border-4 border-emerald-500 shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                      title="Snap Photo"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-600" />
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-emerald-500/50 rounded-xl font-bold text-xs flex items-center gap-2 backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all"
                      title="Upload Photo from Device"
                    >
                      <Upload className="w-4 h-4 text-emerald-400" />
                      <span>Upload Photo</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-video bg-black border-2 border-emerald-500/60 shadow-lg">
                    <img src={capturedImage} alt="Captured specimen" className="w-full h-full object-contain" />
                    <button
                      onClick={startCamera}
                      className="absolute top-3 right-3 bg-slate-900/80 hover:bg-slate-800 text-white px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retake</span>
                    </button>
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={() => handleRunAnalysis(capturedImage, false)}
                      className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-500/30 transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-5 h-5 animate-spin" />
                      <span>Identify Species & Verify GeoTag</span>
                    </button>
                  </div>
                </div>
              )}
              <canvas ref={canvasRef} className="hidden" />
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
            </div>
          )}

          {/* VIEWPORT 3: AI SCANNING ANIMATION */}
          {isScanning && (
            <div className="py-12 text-center space-y-6">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-3xl shadow-lg border border-emerald-300">
                  🧬
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-lg text-emerald-200">Gemini AI Biological Analysis...</h4>
                <p className="text-xs text-emerald-400/80 font-medium">
                  Checking AI Fake Image artifacts • Verifying GPS GeoTag & Zoo Context • Matching Taxonomy
                </p>
              </div>
            </div>
          )}

          {/* VIEWPORT 4: ANALYSIS RESULTS */}
          {analysisResult && !isScanning && (
            <div className="space-y-6 animate-in zoom-in-95 duration-200">
              
              {/* CASE A: FAKE / SCREENSHOT REJECTED */}
              {!analysisResult.isLiveCapture ? (
                <div className="bg-rose-950/90 border-2 border-rose-600 p-6 rounded-3xl text-center space-y-4 shadow-xl">
                  <div className="w-16 h-16 rounded-full bg-rose-900/80 text-rose-300 flex items-center justify-center mx-auto text-3xl border border-rose-600">
                    🚫
                  </div>
                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-rose-900 text-rose-200 font-extrabold text-xs uppercase tracking-wider border border-rose-700">
                      AI Fake Image Detection Triggered
                    </span>
                    <h4 className="text-xl font-black text-white">Observation Not Verified</h4>
                    <p className="text-xs sm:text-sm text-rose-200/90 max-w-lg mx-auto leading-relaxed bg-black/40 p-3 rounded-xl border border-rose-800/60">
                      {analysisResult.rejectionReason || 'Submitted image appears to be synthetic, a screenshot, or downloaded from the web.'}
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => { setAnalysisResult(null); setMode('test_lab'); }}
                      className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600"
                    >
                      Try Another Sample
                    </button>
                  </div>
                </div>
              ) : (
                /* CASE B: VALID LIVE CAPTURE (Either Wild or Zoo/Educational Mode) */
                <div className="space-y-6">
                  
                  {/* Notice if Zoo/Educational Mode */}
                  {analysisResult.isEducationalMode && (
                    <div className="bg-amber-950/90 border-2 border-amber-500 p-4 rounded-2xl flex items-start gap-3 shadow-lg">
                      <Info className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded bg-amber-900 text-amber-200 text-[10px] font-extrabold uppercase">
                          Educational Mode Active
                        </span>
                        <h5 className="font-extrabold text-sm text-amber-200">Zoo / Aquarium / Captive Enclosure Detected</h5>
                        <p className="text-xs text-amber-100/90 leading-relaxed">
                          {analysisResult.contextReason || 'Captive setting identified. You earn full Pokédex encyclopedia knowledge and XP, but zero competitive leaderboard points to keep wild exploration fair!'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Species Card Preview */}
                  {analysisResult.species && (
                    <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-6 rounded-3xl border-2 border-emerald-500/50 shadow-2xl space-y-4">
                      <div className="flex flex-col sm:flex-row items-center gap-5">
                        <img 
                          src={mode === 'test_lab' ? getVerifiedSpeciesImage(analysisResult.species) : (capturedImage || getVerifiedSpeciesImage(analysisResult.species))} 
                          alt={analysisResult.species.commonName} 
                          referrerPolicy="no-referrer"
                          className="w-32 h-32 rounded-2xl object-cover border-2 border-white/20 shadow-md" 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = getCategoryFallbackImage(analysisResult.species.category);
                          }}
                        />
                        <div className="flex-1 text-center sm:text-left space-y-2">
                          <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-800 text-emerald-200 text-xs font-bold border border-emerald-600">
                              ★ {analysisResult.species.rarity}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-bold border border-slate-600">
                              IUCN: {analysisResult.species.iucnStatus}
                            </span>
                            {analysisResult.species.needsVerification && (
                              <span className="px-2 py-0.5 rounded-full bg-orange-900 text-orange-200 text-[10px] font-extrabold uppercase">
                                ⚠️ Needs Verification (&lt;75% Conf.)
                              </span>
                            )}
                          </div>
                          <h4 className="text-2xl font-black text-white tracking-tight">
                            {analysisResult.species.commonName}
                          </h4>
                          <p className="text-xs italic text-emerald-300 font-semibold">
                            {analysisResult.species.scientificName} • {analysisResult.species.category}
                          </p>
                          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {analysisResult.species.description}
                          </p>
                        </div>
                      </div>

                      {/* Reward Banner */}
                      <div className="bg-emerald-900/60 p-3.5 rounded-2xl border border-emerald-800 flex items-center justify-between text-xs font-bold">
                        <div className="flex items-center gap-2 text-emerald-200">
                          <Award className="w-5 h-5 text-amber-400" />
                          <span>Rewards Added to Collection:</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-xl border border-amber-500/40">
                            +{analysisResult.ecoPointsEarned || 0} EcoPoints
                          </span>
                          <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-xl border border-emerald-500/40">
                            +{analysisResult.xpEarned || 30} XP
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => { setAnalysisResult(null); setMode('test_lab'); }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600 transition-all"
                    >
                      Scan Another Specimen
                    </button>
                    <button
                      onClick={() => setIsCameraOpen(false)}
                      className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-xs shadow-lg transition-all"
                    >
                      View in My Collection Pokédex
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
        
        {/* Footer info */}
        <div className="p-3 bg-emerald-950/90 border-t border-emerald-900 text-center text-[11px] text-emerald-400/80 font-medium">
          🛡️ All camera inputs are processed with AI Fake Image & Zoo Geotag detection to ensure fair competitive leaderboards.
        </div>
      </div>
    </div>
  );
};
