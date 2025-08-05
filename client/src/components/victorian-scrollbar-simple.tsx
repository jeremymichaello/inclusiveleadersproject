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
      const scrollTop = window.scrollY;
      
      const maxScroll = documentHeight - windowHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsScrolling(true);
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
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
      
      {/* Scroll Thumb - Victorian Quill */}
      <div 
        className="absolute left-0 right-0 transition-all duration-300"
        style={{
          top: `${scrollProgress}%`,
          transform: 'translateY(-50%)',
          height: '60px',
        }}
      >
        {/* Quill Body */}
        <div 
          className={`w-full h-full rounded transition-all duration-300 ${
            isScrolling ? 'scale-110' : 'scale-100'
          }`}
          style={{
            background: 'linear-gradient(to bottom, #8B4513, #654321)',
            boxShadow: isScrolling 
              ? '0 0 20px rgba(255, 191, 0, 0.6), 0 4px 8px rgba(0, 0, 0, 0.4)' 
              : '0 2px 4px rgba(0, 0, 0, 0.3)',
          }}
        >
          {/* Quill Tip */}
          <div 
            className="absolute bottom-0 left-1/2 w-1 h-3"
            style={{
              transform: 'translateX(-50%)',
              background: 'linear-gradient(to bottom, #654321, #000)',
              borderRadius: '0 0 50% 50%'
            }}
          />
          
          {/* Ink Drop Effect when scrolling */}
          {isScrolling && (
            <div 
              className="absolute top-full left-1/2 w-2 h-2 rounded-full"
              style={{
                transform: 'translateX(-50%)',
                background: 'radial-gradient(circle, rgba(139, 69, 19, 0.8), transparent)',
                animation: 'drip 0.5s ease-out'
              }}
            />
          )}
        </div>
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