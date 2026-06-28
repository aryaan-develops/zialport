"use client";

import { useEffect, useRef, useState } from "react";

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookStyle: (serviceName: string) => void;
}

interface FilterHairstyle {
  id: string;
  name: string;
  service: string;
  svgPath: string;
}

const FILTERS: FilterHairstyle[] = [
  {
    id: "bob",
    name: "Classic Bob",
    service: "Signature Haircut",
    // Draw an outline bob hair shape
    svgPath: "M100 130 C100 80, 300 80, 300 130 C300 240, 270 260, 260 270 C240 240, 220 200, 200 200 C180 200, 160 240, 140 270 C130 260, 100 240, 100 130 Z",
  },
  {
    id: "waves",
    name: "Beachy Waves",
    service: "Signature Full Highlights",
    // Draw wavy lines falling down on the sides
    svgPath: "M110 100 C110 60, 290 60, 290 100 C300 180, 320 240, 310 320 C290 320, 270 290, 260 260 C240 230, 230 230, 210 260 C190 290, 170 320, 150 320 C130 290, 110 240, 110 180 Z",
  },
  {
    id: "crop",
    name: "Textured Crop",
    service: "Signature Haircut",
    // Short crop top
    svgPath: "M120 120 C120 70, 280 70, 280 120 C280 140, 260 150, 240 140 C220 130, 180 130, 160 140 C140 150, 120 140, 120 120 Z",
  },
  {
    id: "curls",
    name: "Voluminous Curls",
    service: "Keratin Smoothing Ritual",
    // Big fluffy curly hair outline
    svgPath: "M90 120 C70 80, 330 80, 310 120 C340 170, 330 260, 300 300 C280 260, 260 240, 240 260 C220 280, 180 280, 160 260 C140 240, 120 260, 100 300 C70 260, 60 170, 90 120 Z",
  },
];

const MOCK_FACE_SHAPES = ["Oval", "Round", "Square", "Heart", "Diamond"];

export default function CameraModal({ isOpen, onClose, onBookStyle }: CameraModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCameraAccess, setHasCameraAccess] = useState<boolean | null>(null);
  
  // Scanning state
  const [isScanning, setIsScanning] = useState(false);
  const [detectedShape, setDetectedShape] = useState("");
  
  // Filter settings
  const [activeFilterId, setActiveFilterId] = useState("bob");
  const [hairScale, setHairScale] = useState(1);
  const [hairYOffset, setHairYOffset] = useState(0);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      setStream(mediaStream);
      setHasCameraAccess(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access blocked or unavailable:", err);
      setHasCameraAccess(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const triggerScan = () => {
    setIsScanning(true);
    setDetectedShape("");
    
    setTimeout(() => {
      setIsScanning(false);
      const randomShape = MOCK_FACE_SHAPES[Math.floor(Math.random() * MOCK_FACE_SHAPES.length)];
      setDetectedShape(randomShape);
    }, 2500);
  };

  const handleBook = () => {
    const selectedFilter = FILTERS.find((f) => f.id === activeFilterId);
    if (selectedFilter) {
      stopCamera();
      onBookStyle(selectedFilter.service);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-on-background/50 backdrop-blur-sm"
        onClick={() => {
          stopCamera();
          onClose();
        }}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-surface border border-primary/20 p-6 md:p-8 shadow-2xl z-10 max-h-[95vh] overflow-y-auto flex flex-col justify-between">
        <button
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="absolute top-6 right-6 text-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        <div className="text-center mb-6">
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary block mb-1">
            Virtual Mirror
          </span>
          <h3 className="font-serif text-xl md:text-2xl text-on-background font-light">
            Face Shape & Hairstyle Filter
          </h3>
        </div>

        {/* Video Viewport Area */}
        <div className="relative aspect-video w-full bg-[#121212] overflow-hidden border border-primary/10 flex items-center justify-center">
          {hasCameraAccess === true ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
              
              {/* Hairstyle SVG Mask Overlay */}
              <div
                className="absolute inset-0 pointer-events-none flex items-center justify-center transition-all duration-300"
                style={{
                  transform: `scale(${hairScale}) translateY(${hairYOffset}px)`,
                }}
              >
                <svg
                  viewBox="0 0 400 400"
                  className="w-72 h-72 fill-primary/30 stroke-primary stroke-2 stroke-dasharray-[4,4] animate-pulse"
                >
                  <path d={FILTERS.find((f) => f.id === activeFilterId)?.svgPath} />
                </svg>
              </div>

              {/* Scanning Red Laser Line */}
              {isScanning && (
                <div className="absolute inset-x-0 h-0.5 bg-red-500 shadow-md shadow-red-500 animate-[bounce_2s_infinite] z-20" />
              )}

              {/* Scan Overlay text */}
              {isScanning && (
                <div className="absolute top-6 bg-black/75 px-4 py-2 text-[10px] font-sans text-white uppercase tracking-[0.2em]">
                  Analyzing Face Outlines...
                </div>
              )}
            </div>
          ) : hasCameraAccess === false ? (
            <div className="text-center p-8 space-y-4 max-w-sm">
              <span className="material-symbols-outlined text-primary text-5xl">videocam_off</span>
              <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed">
                Could not connect to webcam. Please grant camera permission or verify it is not in use by another app.
              </p>
              <button
                onClick={startCamera}
                className="border border-primary px-6 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                Retry Camera
              </button>
            </div>
          ) : (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
              <p className="font-sans text-xs text-secondary mt-2">Connecting webcam feed...</p>
            </div>
          )}
        </div>

        {/* Adjustments & Scanner Button */}
        {hasCameraAccess && (
          <div className="flex flex-wrap justify-between items-center gap-4 py-4 border-b border-primary/10">
            <div className="flex gap-4 items-center">
              <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-secondary">Scale:</span>
              <button
                onClick={() => setHairScale(Math.max(0.6, hairScale - 0.05))}
                className="h-8 w-8 border border-primary/20 text-primary flex items-center justify-center cursor-pointer hover:border-primary"
              >
                -
              </button>
              <button
                onClick={() => setHairScale(Math.min(1.5, hairScale + 0.05))}
                className="h-8 w-8 border border-primary/20 text-primary flex items-center justify-center cursor-pointer hover:border-primary"
              >
                +
              </button>
            </div>

            <div className="flex gap-4 items-center">
              <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-secondary">Vertical:</span>
              <button
                onClick={() => setHairYOffset(hairYOffset - 5)}
                className="h-8 w-8 border border-primary/20 text-primary flex items-center justify-center cursor-pointer hover:border-primary"
              >
                ▲
              </button>
              <button
                onClick={() => setHairYOffset(hairYOffset + 5)}
                className="h-8 w-8 border border-primary/20 text-primary flex items-center justify-center cursor-pointer hover:border-primary"
              >
                ▼
              </button>
            </div>

            <button
              onClick={triggerScan}
              disabled={isScanning}
              className="bg-primary/10 border border-primary/30 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-on-primary transition-all disabled:opacity-50 cursor-pointer"
            >
              {isScanning ? "Scanning..." : "Scan Face Shape"}
            </button>
          </div>
        )}

        {/* Scan Result */}
        {detectedShape && (
          <div className="my-4 bg-primary-container/10 border border-primary/15 p-4 text-center">
            <p className="font-sans text-xs text-secondary">
              Detected Face Shape: <span className="font-serif text-sm font-semibold text-primary">{detectedShape}</span>
            </p>
            <p className="font-sans text-[10px] text-secondary/80 mt-1">
              We recommend styles like <span className="font-bold">Classic Bob</span> or <span className="font-bold">Textured Crop</span> for your features.
            </p>
          </div>
        )}

        {/* Hairstyle Carousel Filters */}
        <div className="mt-6">
          <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-3 text-center">
            Choose Hairstyle Filter
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilterId(filter.id)}
                className={`p-3 text-center border font-sans text-[10px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                  activeFilterId === filter.id
                    ? "border-primary bg-primary text-on-primary"
                    : "border-primary/20 hover:border-primary/60 text-secondary bg-surface"
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>

        {/* Book chosen style */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleBook}
            disabled={!hasCameraAccess}
            className="w-full sm:w-auto bg-primary px-12 py-5 font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer active:scale-95 shadow-xl shadow-primary/10"
          >
            Book This Style
          </button>
        </div>
      </div>
    </div>
  );
}
