import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import victorianPenImage from '@assets/6476602a-5b9c-47b9-b8b6-e128789613fe_1754435857195.png';

export default function VictorianScrollbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [location] = useLocation();
  
  // Only show on unit and module pages
  const isUnitPage = location.startsWith('/unit/');
  const isModulePage = location.startsWith('/module/');
  
  useEffect(() => {
    if (!isUnitPage && !isModulePage) return;
    
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      const maxScroll = documentHeight - windowHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsScrolling(true);
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };
    
    // Listen to both window and document scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [isUnitPage, isModulePage]);
  
  if (!isUnitPage && !isModulePage) {
    return null;
  }
  
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const percentage = (clickY / rect.height) * 100;
    
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const maxScroll = documentHeight - windowHeight;
    const targetScroll = (percentage / 100) * maxScroll;
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };
  
  return (
    <div 
      className="fixed right-6 top-24 bottom-24 w-6 z-[9999]"
      onClick={handleTrackClick}
      style={{
        cursor: 'pointer',
        backgroundColor: 'rgba(139, 69, 19, 0.3)',
        borderRadius: '8px',
        border: '3px solid rgba(139, 69, 19, 0.6)',
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.5)'
      }}
    >
      {/* Track Background */}
      <div 
        className="absolute inset-0 rounded"
        style={{
          background: 'linear-gradient(to bottom, rgba(139, 69, 19, 0.1), rgba(139, 69, 19, 0.3))'
        }}
      />
      
      {/* Calligraphy Text Along Track */}
      <div 
        className="absolute inset-0 flex flex-col justify-between items-center py-4"
        style={{
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          pointerEvents: 'none'
        }}
      >
        <span 
          style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '14px',
            fontWeight: 600,
            color: 'rgba(93, 46, 15, 0.7)',
            letterSpacing: '3px',
            textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
            transform: 'rotate(180deg)'
          }}
        >
          INCLUSIVE
        </span>
        <span 
          style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '14px',
            fontWeight: 600,
            color: 'rgba(93, 46, 15, 0.7)',
            letterSpacing: '3px',
            textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
            transform: 'rotate(180deg)'
          }}
        >
          LEADERS
        </span>
        <span 
          style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '14px',
            fontWeight: 600,
            color: 'rgba(93, 46, 15, 0.7)',
            letterSpacing: '3px',
            textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
            transform: 'rotate(180deg)'
          }}
        >
          PROJECT
        </span>
      </div>
      
      {/* Scroll Thumb - Ornate Golden Fountain Pen */}
      <div 
        className="absolute -left-6 transition-all duration-300"
        style={{
          top: `${scrollProgress}%`,
          transform: 'translateY(-50%)',
          width: '50px',
          height: '120px',
          pointerEvents: 'none'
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
              ? 'drop-shadow(0 0 10px rgba(255, 191, 0, 0.8))' 
              : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))',
            transform: isScrolling ? 'rotate(-5deg)' : 'rotate(0deg)'
          }}
        />
        
        {/* Ink Drop Effect when scrolling down */}
        {isScrolling && (
          <>
            <div 
              className="absolute w-2 h-2 rounded-full"
              style={{
                bottom: '10px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.4))',
                animation: 'drip 0.6s ease-out infinite'
              }}
            />
            <div 
              className="absolute w-1 h-4"
              style={{
                bottom: '5px',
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
      
      {/* Progress Fill */}
      <div 
        className="absolute left-0 top-0 right-0 transition-all duration-300 rounded"
        style={{
          height: `${scrollProgress}%`,
          background: 'linear-gradient(to bottom, rgba(255, 191, 0, 0.3), rgba(255, 191, 0, 0.5))',
          boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.2)'
        }}
      />
    </div>
  );
}