import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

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
      
      console.log('Scroll Debug:', {
        windowHeight,
        documentHeight,
        scrollTop,
        scrollable: documentHeight > windowHeight
      });
      
      const maxScroll = documentHeight - windowHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      
      console.log('Progress:', progress);
      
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
      className="fixed right-4 top-20 bottom-20 w-4 z-[9999]"
      onClick={handleTrackClick}
      style={{
        cursor: 'pointer',
        backgroundColor: 'rgba(139, 69, 19, 0.2)',
        borderRadius: '8px',
        border: '2px solid rgba(139, 69, 19, 0.4)',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Track Background */}
      <div 
        className="absolute inset-0 rounded"
        style={{
          background: 'linear-gradient(to bottom, rgba(139, 69, 19, 0.1), rgba(139, 69, 19, 0.3))'
        }}
      />
      
      {/* Scroll Thumb - Elegant Quill Feather */}
      <div 
        className="absolute -left-4 transition-all duration-300"
        style={{
          top: `${scrollProgress}%`,
          transform: 'translateY(-50%)',
          width: '40px',
          height: '80px',
          pointerEvents: 'none'
        }}
      >
        {/* Quill Feather Shape */}
        <svg 
          viewBox="0 0 40 80" 
          className={`w-full h-full transition-transform duration-300 ${
            isScrolling ? 'scale-110' : 'scale-100'
          }`}
        >
          {/* Feather Body */}
          <path
            d="M 20 5 Q 15 20, 18 40 T 20 75"
            stroke="#8B4513"
            strokeWidth="2"
            fill="none"
          />
          
          {/* Feather Barbs */}
          <path
            d="M 20 10 L 10 15 M 20 10 L 30 15 
               M 20 20 L 8 25 M 20 20 L 32 25
               M 20 30 L 10 35 M 20 30 L 30 35"
            stroke="#A0522D"
            strokeWidth="1"
            opacity="0.7"
          />
          
          {/* Quill Shaft */}
          <rect
            x="19"
            y="40"
            width="2"
            height="35"
            fill="url(#quillGradient)"
          />
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="quillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B4513" />
              <stop offset="100%" stopColor="#2C1810" />
            </linearGradient>
          </defs>
          
          {/* Quill Tip */}
          <polygon
            points="20,75 19,78 21,78"
            fill="#000"
          />
        </svg>
        
        {/* Ink Drop Effect when scrolling */}
        {isScrolling && (
          <div 
            className="absolute left-1/2 w-1 h-1 rounded-full"
            style={{
              bottom: '-5px',
              transform: 'translateX(-50%)',
              background: 'rgba(0, 0, 0, 0.8)',
              animation: 'drip 0.5s ease-out infinite'
            }}
          />
        )}
        
        {/* Golden Glow when scrolling */}
        {isScrolling && (
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255, 191, 0, 0.3), transparent)',
              filter: 'blur(10px)',
              animation: 'pulse 1s ease-in-out infinite'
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