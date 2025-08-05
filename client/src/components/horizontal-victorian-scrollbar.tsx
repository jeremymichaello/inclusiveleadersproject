import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import victorianPenImage from '@assets/880e3004-4063-4484-99c5-aa99c451504f_1754436004483.png';

interface HorizontalVictorianScrollbarProps {
  totalModules: number;
  currentModule?: number;
}

export default function HorizontalVictorianScrollbar({ totalModules, currentModule = 0 }: HorizontalVictorianScrollbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [location] = useLocation();
  
  // Only show on unit landing pages
  const isUnitPage = location.startsWith('/unit/') && !location.includes('/module/');
  
  useEffect(() => {
    if (!isUnitPage) return;
    
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      const windowWidth = window.innerWidth;
      const documentWidth = document.documentElement.scrollWidth;
      const scrollLeft = window.scrollX || document.documentElement.scrollLeft;
      
      const maxScroll = documentWidth - windowWidth;
      const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsScrolling(true);
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };
    
    // Listen to scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [isUnitPage]);
  
  if (!isUnitPage) {
    return null;
  }
  
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    
    const documentWidth = document.documentElement.scrollWidth;
    const windowWidth = window.innerWidth;
    const maxScroll = documentWidth - windowWidth;
    const targetScroll = (percentage / 100) * maxScroll;
    
    window.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };
  
  // Calculate which module section we're in
  const moduleProgress = (scrollProgress / 100) * totalModules;
  const currentModuleIndex = Math.floor(moduleProgress);
  
  return (
    <div 
      className="fixed bottom-8 left-24 right-24 h-10 z-[9999]"
      onClick={handleTrackClick}
      style={{
        cursor: 'pointer',
        backgroundColor: 'rgba(255, 248, 230, 0.8)',
        borderRadius: '8px',
        border: '3px solid rgba(139, 69, 19, 0.8)',
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.5)'
      }}
    >
      {/* Track Background */}
      <div 
        className="absolute inset-0 rounded"
        style={{
          background: 'linear-gradient(to right, rgba(139, 69, 19, 0.1), rgba(139, 69, 19, 0.3))'
        }}
      />
      
      {/* Module Markers */}
      <div className="absolute inset-0 flex items-center">
        {Array.from({ length: totalModules }, (_, i) => (
          <div
            key={i}
            className="flex-1 border-r border-brown-300/30 h-full flex items-center justify-center"
            style={{
              borderColor: i === totalModules - 1 ? 'transparent' : 'rgba(139, 69, 19, 0.3)'
            }}
          >
            <span
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '10px',
                fontWeight: 600,
                color: 'rgba(93, 46, 15, 0.6)',
                letterSpacing: '1px'
              }}
            >
              1.{i + 1}
            </span>
          </div>
        ))}
      </div>
      
      {/* Calligraphy Text that appears as pen moves */}
      <div 
        className="absolute inset-0 flex items-center px-4 overflow-hidden"
        style={{
          pointerEvents: 'none'
        }}
      >
        <div
          className="flex items-center"
          style={{
            width: `${scrollProgress}%`,
            overflow: 'hidden',
            transition: 'width 0.3s ease-out'
          }}
        >
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '16px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '2px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
              whiteSpace: 'nowrap'
            }}
          >
            INCLUSIVE LEADERS PROJECT
          </span>
        </div>
      </div>
      
      {/* Scroll Thumb - Ornate Golden Fountain Pen */}
      <div 
        className="absolute -top-8 transition-all duration-300"
        style={{
          left: `${scrollProgress}%`,
          transform: 'translateX(-50%)',
          width: '120px',
          height: '80px',
          pointerEvents: 'none',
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
            filter: isScrolling 
              ? 'drop-shadow(0 0 15px rgba(255, 191, 0, 0.9))' 
              : 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))'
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
  );
}