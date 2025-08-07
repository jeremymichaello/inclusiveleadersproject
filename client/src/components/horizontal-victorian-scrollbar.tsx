import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'wouter';
import victorianPenImage from '@assets/880e3004-4063-4484-99c5-aa99c451504f_1754436004483.png';
import rightArrowImage from '@assets/f8800cd5-a30a-4aaf-ac0b-d218c0ba6cd3_1754512910742.png';
import leftArrowImage from '@assets/image_1754513155233.png';

interface HorizontalVictorianScrollbarProps {
  totalModules: number;
  currentModule?: number;
  onModuleChange?: (index: number) => void;
  modulePrefix?: string;
}

export default function HorizontalVictorianScrollbar({ totalModules, currentModule = 0, onModuleChange, modulePrefix = '1' }: HorizontalVictorianScrollbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [location] = useLocation();
  const trackRef = useRef<HTMLDivElement>(null);
  
  // Show on EVERY SINGLE PAGE - Victorian scroller must be on every page!
  const isUnitPage = (location.startsWith('/unit/') || location === '/north' || location === '/east' || location === '/south' || location === '/west');
  const isModulePage = location.startsWith('/module/');
  const isDashboard = location === '/dashboard';
  const isOtherPage = !isUnitPage && !isModulePage && !isDashboard;
  const shouldShow = true; // Always show on every page
  
  useEffect(() => {
    if (!shouldShow) return;
    
    // Set progress based on current module
    const progress = totalModules > 0 ? (currentModule / (totalModules - 1)) * 100 : 0;
    setScrollProgress(Math.min(100, Math.max(0, progress)));
  }, [shouldShow, currentModule, totalModules]);
  
  // Handle mouse move for dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !trackRef.current || !onModuleChange) return;
      
      const rect = trackRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      
      setScrollProgress(percentage);
      const targetModule = Math.round((percentage / 100) * (totalModules - 1));
      onModuleChange(targetModule);
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
      setIsScrolling(false);
    };
    
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, totalModules, onModuleChange]);
  
  if (!shouldShow) {
    return null;
  }
  
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onModuleChange || isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    
    // Calculate which module index to jump to
    const targetModule = Math.round((percentage / 100) * (totalModules - 1));
    onModuleChange(targetModule);
  };
  
  const handlePenMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setIsScrolling(true);
  };
  
  // Arrow navigation functions
  const handleLeftArrow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onModuleChange && currentModule > 0) {
      onModuleChange(currentModule - 1);
      setIsScrolling(true);
      setTimeout(() => setIsScrolling(false), 300);
    }
  };
  
  const handleRightArrow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onModuleChange && currentModule < totalModules - 1) {
      onModuleChange(currentModule + 1);
      setIsScrolling(true);
      setTimeout(() => setIsScrolling(false), 300);
    }
  };
  
  // Use the provided currentModule prop instead of calculating
  const currentModuleIndex = currentModule;
  
  return (
    <div className="fixed bottom-2 md:bottom-8 left-1/2 transform -translate-x-1/2 h-20 md:h-40 z-[9999] flex items-center px-2">
      {/* Left Arrow Control - Responsive sizing */}
      <div 
        className="flex-shrink-0 cursor-pointer transition-all duration-300 hover:scale-110 group mr-2 md:mr-8"
        onClick={handleLeftArrow}
        title="Previous module"
        style={{
          width: 'clamp(60px, 12vw, 160px)',
          height: 'clamp(60px, 12vw, 160px)',
          opacity: currentModule > 0 ? 1 : 0.4,
          pointerEvents: currentModule > 0 ? 'auto' : 'none'
        }}
      >
        <img 
          src={leftArrowImage}
          alt="Previous"
          className="w-full h-full object-contain transition-all duration-300"
          style={{
            filter: currentModule > 0 
              ? 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.7)) brightness(1.4) saturate(1.4)' 
              : 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.3)) brightness(0.5) grayscale(0.5)',
            transform: currentModule > 0 ? 'scale(1)' : 'scale(0.75)'
          }}
        />
      </div>

      {/* Main Scrollbar Track - Responsive width */}
      <div 
        ref={trackRef}
        className="relative h-8 md:h-16"
        onClick={handleTrackClick}
        style={{
          width: 'clamp(200px, 60vw, 900px)',
          cursor: isDragging ? 'grabbing' : 'pointer',
          backgroundColor: 'rgba(255, 248, 230, 0.95)',
          borderRadius: 'clamp(6px, 1.5vw, 12px)',
          border: 'clamp(2px, 0.5vw, 4px) solid rgba(139, 69, 19, 0.9)',
          boxShadow: '0 10px 20px rgba(0, 0, 0, 0.6)'
        }}
      >
      {/* Track Background */}
      <div 
        className="absolute inset-0 rounded"
        style={{
          background: 'linear-gradient(to right, rgba(139, 69, 19, 0.1), rgba(139, 69, 19, 0.3))'
        }}
      />
      

      
      {/* Calligraphy Text that appears as pen moves - Starts directly on scrollbar */}
      <div 
        className="absolute inset-0 flex items-center overflow-hidden rounded"
        style={{
          pointerEvents: 'none'
        }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 flex items-center"
          style={{
            width: `${scrollProgress}%`,
            overflow: 'hidden',
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            paddingLeft: '4px'
          }}
        >
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(12px, 3vw, 22px)',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5D2E0F',
              letterSpacing: '0.5px',
              textShadow: '2px 2px 4px rgba(139, 69, 19, 0.7)',
              whiteSpace: 'nowrap',
              lineHeight: 'clamp(32px, 8vw, 64px)'
            }}
          >
            Welcome to the Inclusive Leaders Project at the Special School District of St. Louis County
          </span>
        </div>
      </div>
      
      {/* Scroll Thumb - Ornate Golden Fountain Pen */}
      <div 
        className="absolute -top-4 md:-top-8 transition-all duration-300 group"
        onMouseDown={handlePenMouseDown}
        title="Drag to navigate through modules"
        style={{
          left: `${scrollProgress}%`,
          transform: 'translateX(-50%)',
          width: 'clamp(60px, 15vw, 120px)',
          height: 'clamp(40px, 10vw, 80px)',
          cursor: isDragging ? 'grabbing' : 'grab',
          pointerEvents: 'auto',
          zIndex: 10
        }}
      >
        {/* Using the ornate pen image */}
        <img 
          src={victorianPenImage}
          alt="Victorian Fountain Pen"
          className={`w-full h-full object-contain transition-transform duration-300 ${
            isScrolling ? 'scale-110' : 'scale-100'
          }`}
          style={{
            filter: isDragging 
              ? 'drop-shadow(0 0 20px rgba(255, 215, 0, 1))' 
              : isScrolling 
                ? 'drop-shadow(0 0 15px rgba(255, 191, 0, 0.9))' 
                : 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))',
            userSelect: 'none'
          }}
        />
        
        {/* Ink Drop Effect when scrolling */}
        {isScrolling && (
          <>
            <div 
              className="absolute w-2 h-2 rounded-full"
              style={{
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.4))',
                animation: 'drip 0.6s ease-out infinite'
              }}
            />
            <div 
              className="absolute w-1 h-4"
              style={{
                bottom: '15px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.6), transparent)',
                animation: 'drip 0.6s ease-out infinite',
                animationDelay: '0.2s'
              }}
            />
          </>
        )}
        
        {/* Golden Glow when scrolling */}
        {isScrolling && (
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at center, rgba(255, 191, 0, 0.4), transparent)',
              filter: 'blur(15px)',
              animation: 'pulse 1s ease-in-out infinite',
              pointerEvents: 'none'
            }}
          />
        )}
      </div>
      </div>

      {/* Right Arrow Control - Responsive sizing */}
      <div 
        className="flex-shrink-0 cursor-pointer transition-all duration-300 hover:scale-110 group ml-2 md:ml-8"
        onClick={handleRightArrow}
        title="Next module"
        style={{
          width: 'clamp(60px, 12vw, 160px)',
          height: 'clamp(60px, 12vw, 160px)',
          opacity: currentModule < totalModules - 1 ? 1 : 0.4,
          pointerEvents: currentModule < totalModules - 1 ? 'auto' : 'none'
        }}
      >
        <img 
          src={rightArrowImage}
          alt="Next"
          className="w-full h-full object-contain transition-all duration-300"
          style={{
            filter: currentModule < totalModules - 1 
              ? 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.7)) brightness(1.4) saturate(1.4)' 
              : 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.3)) brightness(0.5) grayscale(0.5)',
            transform: currentModule < totalModules - 1 ? 'scale(1)' : 'scale(0.75)'
          }}
        />
      </div>
    </div>
  );
}