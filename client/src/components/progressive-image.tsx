import { useState, useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";

interface ProgressiveImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
  loading?: "lazy" | "eager";
  onLoad?: () => void;
  onError?: () => void;
  showReloadButton?: boolean;
}

export default function ProgressiveImage({
  src,
  alt,
  placeholder,
  className = "",
  loading = "lazy",
  onLoad,
  onError,
  showReloadButton = false
}: ProgressiveImageProps) {
  const [imageSrc, setImageSrc] = useState<string>(placeholder || "");
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isReloading, setIsReloading] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const loadImage = () => {
    setIsReloading(true);
    setImageError(false);
    setImageLoaded(false);
    
    const img = new Image();
    
    img.onload = () => {
      setImageSrc(src);
      setImageLoaded(true);
      setIsReloading(false);
      onLoad?.();
    };
    
    img.onerror = () => {
      setImageError(true);
      setIsReloading(false);
      onError?.();
    };
    
    // Use intersection observer for lazy loading
    if (loading === "lazy" && imgRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              img.src = src;
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "50px" }
      );
      
      observer.observe(imgRef.current);
      
      return () => observer.disconnect();
    } else {
      // Load immediately for eager loading
      img.src = src;
    }
  };

  useEffect(() => {
    loadImage();
  }, [src, loading, onLoad, onError]);

  const handleReload = () => {
    // Force reload by adding a timestamp to bust cache
    const timestamp = new Date().getTime();
    const reloadSrc = src.includes('?') ? `${src}&t=${timestamp}` : `${src}?t=${timestamp}`;
    
    setIsReloading(true);
    setImageError(false);
    setImageLoaded(false);
    
    const img = new Image();
    
    img.onload = () => {
      setImageSrc(reloadSrc);
      setImageLoaded(true);
      setIsReloading(false);
      onLoad?.();
    };
    
    img.onerror = () => {
      setImageError(true);
      setIsReloading(false);
      onError?.();
    };
    
    img.src = reloadSrc;
  };

  if (imageError) {
    return (
      <div 
        className={`bg-gray-800 flex items-center justify-center text-gray-400 ${className}`}
        role="img"
        aria-label={`Failed to load image: ${alt}`}
      >
        <div className="text-center">
          <div className="text-2xl mb-2">📷</div>
          <p className="text-xs">Image unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={imageSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading={loading}
      />
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
          <div className="loading-skeleton w-full h-full" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}