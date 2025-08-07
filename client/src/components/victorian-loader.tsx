import { useState, useEffect } from 'react';
import { Feather, BookOpen, Compass, Sparkles } from 'lucide-react';

interface VictorianLoaderProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'compass' | 'quill' | 'book' | 'ornate';
}

export function VictorianLoader({ 
  text = "Loading manuscript...", 
  size = 'medium',
  variant = 'quill' 
}: VictorianLoaderProps) {
  const [inkLevel, setInkLevel] = useState(0);
  const [quillPosition, setQuillPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const interval = setInterval(() => {
      setInkLevel(prev => (prev + 10) % 100);
    }, 200);
    
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setQuillPosition({
        x: Math.sin(Date.now() / 1000) * 10,
        y: Math.cos(Date.now() / 1000) * 5
      });
    }, 50);
    
    return () => clearInterval(interval);
  }, []);
  
  const sizes = {
    small: 'w-32 h-32',
    medium: 'w-48 h-48',
    large: 'w-64 h-64'
  };
  
  const textSizes = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  };

  const renderLoader = () => {
    switch (variant) {
      case 'compass':
        return (
          <div className="relative">
            <Compass 
              className={`${sizes[size]} text-amber-700 animate-spin`}
              style={{
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.6))',
                animation: 'spin 3s linear infinite, pulse 2s ease-in-out infinite'
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="w-2 h-2 bg-amber-600 rounded-full"
                style={{
                  boxShadow: '0 0 20px rgba(255, 215, 0, 0.8)',
                  animation: 'pulse 1s ease-in-out infinite'
                }}
              />
            </div>
          </div>
        );
        
      case 'book':
        return (
          <div className="relative">
            <BookOpen 
              className={`${sizes[size]} text-amber-700`}
              style={{
                filter: 'drop-shadow(0 0 15px rgba(139, 69, 19, 0.6))',
                animation: 'bookFlip 2s ease-in-out infinite'
              }}
            />
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2"
                style={{
                  width: '100%',
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, #8B4513, transparent)',
                  transform: `translate(-50%, -50%) rotate(${i * 60}deg)`,
                  animation: `bookLine ${1.5 + i * 0.5}s ease-in-out infinite`,
                  opacity: 0.6
                }}
              />
            ))}
          </div>
        );
        
      case 'ornate':
        return (
          <div className="relative">
            <div className={`${sizes[size]} relative`}>
              {/* Ornate border animation */}
              <svg className="absolute inset-0 w-full h-full">
                <defs>
                  <linearGradient id="ornateGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8">
                      <animate attributeName="stop-color" 
                        values="#FFD700;#8B4513;#FFD700" 
                        dur="3s" 
                        repeatCount="indefinite" />
                    </stop>
                    <stop offset="100%" stopColor="#8B4513" stopOpacity="0.8">
                      <animate attributeName="stop-color" 
                        values="#8B4513;#FFD700;#8B4513" 
                        dur="3s" 
                        repeatCount="indefinite" />
                    </stop>
                  </linearGradient>
                </defs>
                <rect 
                  x="10" y="10" 
                  width="calc(100% - 20px)" 
                  height="calc(100% - 20px)"
                  fill="none"
                  stroke="url(#ornateGradient)"
                  strokeWidth="3"
                  strokeDasharray="10 5"
                  rx="15"
                  ry="15"
                  style={{
                    animation: 'dashRotate 10s linear infinite'
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles 
                  className="w-1/2 h-1/2 text-amber-600"
                  style={{
                    filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8))',
                    animation: 'sparkle 1.5s ease-in-out infinite'
                  }}
                />
              </div>
            </div>
          </div>
        );
        
      case 'quill':
      default:
        return (
          <div className="relative">
            <Feather 
              className={`${sizes[size]} text-amber-700`}
              style={{
                transform: `translate(${quillPosition.x}px, ${quillPosition.y}px) rotate(${inkLevel * 3.6}deg)`,
                filter: 'drop-shadow(0 0 15px rgba(139, 69, 19, 0.6))',
                transformOrigin: 'bottom right'
              }}
            />
            {/* Ink drops */}
            <div className="absolute bottom-0 right-0">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-amber-900 rounded-full"
                  style={{
                    animation: `inkDrop ${1.5 + i * 0.3}s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`,
                    transform: `translate(${i * 5}px, ${i * 3}px)`
                  }}
                />
              ))}
            </div>
            {/* Writing animation */}
            <div 
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent"
              style={{
                width: `${inkLevel}%`,
                filter: 'blur(2px)',
                opacity: 0.6
              }}
            />
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8">
      <div className="relative">
        {renderLoader()}
      </div>
      
      <div className="text-center space-y-2">
        <p 
          className={`${textSizes[size]} animate-pulse`}
          style={{ 
            fontFamily: 'Playfair Display, serif',
            color: '#5D2E0F',
            fontWeight: 600,
            letterSpacing: '0.05em'
          }}
        >
          {text}
        </p>
        
        {/* Progress dots */}
        <div className="flex justify-center space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-amber-700"
              style={{
                animation: `dotPulse 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
                opacity: inkLevel > (i * 33) ? 1 : 0.3
              }}
            />
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes bookFlip {
          0%, 100% { transform: rotateY(0deg); }
          50% { transform: rotateY(20deg); }
        }
        
        @keyframes bookLine {
          0%, 100% { 
            opacity: 0.2; 
            transform: translate(-50%, -50%) rotate(var(--rotation)) scaleX(0.5);
          }
          50% { 
            opacity: 0.8; 
            transform: translate(-50%, -50%) rotate(var(--rotation)) scaleX(1);
          }
        }
        
        @keyframes dashRotate {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 30; }
        }
        
        @keyframes sparkle {
          0%, 100% { 
            transform: scale(1) rotate(0deg);
            opacity: 0.8;
          }
          50% { 
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
          }
        }
        
        @keyframes inkDrop {
          0% { 
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% { 
            transform: translateY(20px) scale(0);
            opacity: 0;
          }
        }
        
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}

// Skeleton loader for content
export function VictorianSkeleton({ 
  lines = 3,
  className = "" 
}: { 
  lines?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className}`}>
      {[...Array(lines)].map((_, i) => (
        <div
          key={i}
          className="h-4 rounded-lg skeleton-loading"
          style={{
            width: `${100 - i * 15}%`,
            backgroundColor: 'rgba(139, 69, 19, 0.1)',
            backgroundImage: 'linear-gradient(90deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 215, 0, 0.2) 50%, rgba(139, 69, 19, 0.1) 100%)',
            backgroundSize: '200% 100%',
            animation: `shimmer ${2 + i * 0.2}s infinite`
          }}
        />
      ))}
    </div>
  );
}

export default VictorianLoader;