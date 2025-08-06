import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import victorianPenImage from '@assets/880e3004-4063-4484-99c5-aa99c451504f_1754436004483.png';

export default function VictorianScrollbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [location] = useLocation();
  
  // Completely disabled - removing all sidebar scrollers
  const isUnitPage = false; // Disabled for unit pages
  const isModulePage = false; // Disabled for module pages
  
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
      className="fixed right-8 top-24 bottom-24 w-10 z-[9999]"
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
          background: 'linear-gradient(to bottom, rgba(139, 69, 19, 0.1), rgba(139, 69, 19, 0.3))'
        }}
      />
      
      {/* Calligraphy Text Along Track */}
      <div 
        className="absolute inset-0 flex flex-col justify-center items-center"
        style={{
          writingMode: 'vertical-lr',
          textOrientation: 'upright',
          pointerEvents: 'none'
        }}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            I
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            N
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            C
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            L
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            U
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            S
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            I
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            V
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            E
          </span>
          <span style={{ height: '20px' }} />
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            L
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            E
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            A
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            D
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            E
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            R
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            S
          </span>
          <span style={{ height: '20px' }} />
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            P
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            R
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            O
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            J
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            E
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            C
          </span>
          <span 
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(93, 46, 15, 0.8)',
              letterSpacing: '1px',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)'
            }}
          >
            T
          </span>
        </div>
      </div>
      
      {/* Scroll Thumb - Ornate Golden Fountain Pen */}
      <div 
        className="absolute -left-10 transition-all duration-300"
        style={{
          top: `${scrollProgress}%`,
          transform: 'translateY(-50%) rotate(90deg)',
          width: '100px',
          height: '120px',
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