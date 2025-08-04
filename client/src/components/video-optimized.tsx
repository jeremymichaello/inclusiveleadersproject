import { useEffect, useRef, useState } from "react";

interface VideoOptimizedProps {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  preload?: "none" | "metadata" | "auto";
  onLoadStart?: () => void;
  onLoadedData?: () => void;
  onError?: () => void;
  brightOverlay?: boolean;
}

export default function VideoOptimized({
  src,
  poster,
  className = "",
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "metadata",
  onLoadStart,
  onLoadedData,
  onError,
  brightOverlay = false
}: VideoOptimizedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Create intersection observer for performance optimization
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
          
          if (entry.isIntersecting && autoPlay) {
            // Delay video loading until it's in view
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // Auto-play was prevented, which is fine
                console.log("Video autoplay prevented");
              });
            }
          } else if (!entry.isIntersecting) {
            video.pause();
          }
        });
      },
      { threshold: 0.25 } // Start playing when 25% visible
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [autoPlay]);

  const handleLoadStart = () => {
    setIsLoading(true);
    onLoadStart?.();
  };

  const handleLoadedData = () => {
    setIsLoading(false);
    onLoadedData?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  // Progressive quality loading - could be enhanced with multiple sources
  const getOptimizedSrc = () => {
    // Simple optimization: add quality parameters for cloud-hosted videos
    if (src.includes('cloudinary.com')) {
      return src.replace('/upload/', '/upload/q_auto:low,f_auto/');
    }
    return src;
  };

  if (hasError) {
    return (
      <div 
        className={`bg-gray-800 flex items-center justify-center text-gray-400 ${className}`}
        role="img"
        aria-label="Video failed to load"
      >
        <div className="text-center">
          <div className="text-4xl mb-2">🎥</div>
          <p className="text-sm">Video unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <video
        ref={videoRef}
        src={getOptimizedSrc()}
        poster={poster}
        autoPlay={autoPlay && isInView}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        preload={preload}
        onLoadStart={handleLoadStart}
        onLoadedData={handleLoadedData}
        onError={handleError}
        className="w-full h-full object-cover"
        style={{
          filter: brightOverlay ? 'brightness(1.2) contrast(0.9)' : 'brightness(0.7) contrast(1.1)',
        }}
        aria-label="Background video"
      />
      
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-800 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="loading-skeleton w-full h-full" />
        </div>
      )}
      
      {/* Video overlay - adjusted for theme */}
      <div 
        className={brightOverlay ? 
          "absolute inset-0 bg-gradient-to-br from-white/70 via-blue-50/60 to-purple-50/70" :
          "absolute inset-0 bg-gradient-to-br from-gray-900/30 via-gray-800/20 to-gray-900/40"
        }
        aria-hidden="true"
      />
    </div>
  );
}