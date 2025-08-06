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
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[9999]">
      {/* Decorative Filigree Line Above Scrollbar */}
      <div 
        className="absolute left-1/2 transform -translate-x-1/2"
        style={{
          bottom: '180px',
          width: '1200px',
          height: '80px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 80'%3E%3Cdefs%3E%3ClinearGradient id='goldGrad' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23F4E4BC'/%3E%3Cstop offset='50%25' style='stop-color:%23D4AF37'/%3E%3Cstop offset='100%25' style='stop-color:%238B6914'/%3E%3C/linearGradient%3E%3C/defs%3E%3C!-- Center medallion with ILP --%3E%3Ccircle cx='600' cy='40' r='25' fill='url(%23goldGrad)' stroke='%238B6914' stroke-width='2'/%3E%3Ctext x='600' y='47' text-anchor='middle' font-family='serif' font-size='20' font-weight='bold' fill='%235D2E0F'%3EILP%3C/text%3E%3C!-- Left ornamental flourishes --%3E%3Cpath d='M 50 40 Q 150 20, 250 40 T 450 40 Q 500 35, 550 40' stroke='url(%23goldGrad)' stroke-width='3' fill='none'/%3E%3Cpath d='M 100 40 Q 120 30, 140 40 T 180 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 250 40 Q 270 30, 290 40 T 330 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 400 40 Q 420 30, 440 40 T 480 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C!-- Right ornamental flourishes --%3E%3Cpath d='M 650 40 Q 700 35, 750 40 T 950 40 Q 1050 20, 1150 40' stroke='url(%23goldGrad)' stroke-width='3' fill='none'/%3E%3Cpath d='M 720 40 Q 740 30, 760 40 T 800 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 870 40 Q 890 30, 910 40 T 950 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 1020 40 Q 1040 30, 1060 40 T 1100 40' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C!-- Decorative swirls --%3E%3Ccircle cx='150' cy='35' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='350' cy='35' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='850' cy='35' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='1050' cy='35' r='3' fill='url(%23goldGrad)'/%3E%3C!-- Chain pattern below --%3E%3Cpath d='M 100 55 Q 110 60, 120 55 T 140 55 Q 150 60, 160 55 T 180 55 Q 190 60, 200 55 T 220 55 Q 230 60, 240 55 T 260 55 Q 270 60, 280 55 T 300 55 Q 310 60, 320 55 T 340 55 Q 350 60, 360 55 T 380 55 Q 390 60, 400 55 T 420 55 Q 430 60, 440 55 T 460 55 Q 470 60, 480 55 T 500 55' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 700 55 Q 710 60, 720 55 T 740 55 Q 750 60, 760 55 T 780 55 Q 790 60, 800 55 T 820 55 Q 830 60, 840 55 T 860 55 Q 870 60, 880 55 T 900 55 Q 910 60, 920 55 T 940 55 Q 950 60, 960 55 T 980 55 Q 990 60, 1000 55 T 1020 55 Q 1030 60, 1040 55 T 1060 55 Q 1070 60, 1080 55 T 1100 55' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          filter: 'drop-shadow(0 4px 8px rgba(139, 69, 19, 0.4)) brightness(1.2)',
          pointerEvents: 'none'
        }}
      />
      
      {/* Scrollbar Container */}
      <div className="h-40 flex items-center">
        {/* Left Arrow Control - 160px */}
        <div 
        className="flex-shrink-0 cursor-pointer transition-all duration-300 hover:scale-110 group mr-8"
        onClick={handleLeftArrow}
        title="Previous module"
        style={{
          width: '160px',
          height: '160px',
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

      {/* Main Scrollbar Track - 900px wide */}
      <div 
        ref={trackRef}
        className="relative h-16"
        onClick={handleTrackClick}
        style={{
          width: '900px',
          cursor: isDragging ? 'grabbing' : 'pointer',
          backgroundColor: 'rgba(255, 248, 230, 0.95)',
          borderRadius: '12px',
          border: '4px solid rgba(139, 69, 19, 0.9)',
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
              fontSize: '22px',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5D2E0F',
              letterSpacing: '0.5px',
              textShadow: '2px 2px 4px rgba(139, 69, 19, 0.7)',
              whiteSpace: 'nowrap',
              lineHeight: '64px'
            }}
          >
            Welcome to the Inclusive Leaders Project at the Special School District of St. Louis County
          </span>
        </div>
      </div>
      
      {/* Scroll Thumb - Ornate Golden Fountain Pen */}
      <div 
        className="absolute -top-8 transition-all duration-300 group"
        onMouseDown={handlePenMouseDown}
        title="Drag to navigate through modules"
        style={{
          left: `${scrollProgress}%`,
          transform: 'translateX(-50%)',
          width: '120px',
          height: '80px',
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

        {/* Right Arrow Control - 160px */}
        <div 
        className="flex-shrink-0 cursor-pointer transition-all duration-300 hover:scale-110 group ml-8"
        onClick={handleRightArrow}
        title="Next module"
        style={{
          width: '160px',
          height: '160px',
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
    </div>
  );
}