import { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'wouter';

interface VictorianScrollbarProps {
  className?: string;
}

export default function VictorianScrollbar({ className = '' }: VictorianScrollbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [inkDrops, setInkDrops] = useState<Array<{ id: number; y: number }>>([]);

  const updateScrollProgress = useCallback(() => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY;
    
    const maxScroll = documentHeight - windowHeight;
    const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
    
    // Determine scroll direction and add ink drops when scrolling down
    if (scrollTop > lastScrollTop) {
      setScrollDirection('down');
      // Add ink drop when scrolling down
      const newDrop = {
        id: Date.now(),
        y: progress
      };
      setInkDrops(prev => [...prev.slice(-5), newDrop]); // Keep only last 5 drops
    } else if (scrollTop < lastScrollTop) {
      setScrollDirection('up');
    }
    setLastScrollTop(scrollTop);
    
    setScrollProgress(Math.min(100, Math.max(0, progress)));
    setIsScrolling(true);
  }, [lastScrollTop]);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      updateScrollProgress();

      // Clear existing timeout and set new one
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
        setScrollDirection(null);
      }, 200);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', updateScrollProgress);
    
    // Initial calculation
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollProgress);
      clearTimeout(scrollTimeout);
    };
  }, [updateScrollProgress]);

  // Clean up old ink drops
  useEffect(() => {
    const interval = setInterval(() => {
      setInkDrops(prev => prev.filter(drop => Date.now() - drop.id < 2000));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Use wouter's location hook for reactive updates
  const [location] = useLocation();
  
  // Only show on unit landing pages and module pages
  const isUnitPage = /^\/unit\/[^/]+$/.test(location);
  const isModulePage = /^\/module\/[^/]+$/.test(location);
  
  // Debug logging
  console.log('Victorian Scrollbar - Location:', location, 'Is Unit Page:', isUnitPage, 'Is Module Page:', isModulePage);
  
  if (!isUnitPage && !isModulePage) {
    return null;
  }

  const handleScrollbarClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const clickY = event.clientY - rect.top;
    const trackHeight = rect.height * 0.8; // 4/5 height
    const trackTop = rect.height * 0.1; // top offset
    
    const relativeClickY = clickY - trackTop;
    const percentage = Math.max(0, Math.min(100, (relativeClickY / trackHeight) * 100));
    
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
    <div className={`fixed right-4 top-0 h-full z-[9999] ${className}`}
         style={{ pointerEvents: 'auto' }}>
      {/* Victorian Scrollbar Track */}
      <div className="relative h-full flex items-center">
        <div 
          className={`w-3 h-4/5 bg-gradient-to-b from-amber-900/50 to-amber-700/70 rounded-full border-2 border-amber-600/60 shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 ${
            isScrolling ? 'opacity-100 scale-110' : 'opacity-90 scale-100'
          }`}
          style={{
            boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2)'
          }}
          onClick={handleScrollbarClick}
          role="scrollbar"
          aria-orientation="vertical"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp') {
              window.scrollBy({ top: -100, behavior: 'smooth' });
            } else if (e.key === 'ArrowDown') {
              window.scrollBy({ top: 100, behavior: 'smooth' });
            } else if (e.key === 'Home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (e.key === 'End') {
              window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            }
          }}
        >
          {/* Scroll Thumb with Quill */}
          <div 
            className={`absolute w-8 h-16 -left-3 transition-all duration-300 ease-out ${
              isScrolling ? 'scale-110 victorian-quill-active' : 'scale-100'
            }`}
            style={{
              top: `${scrollProgress}%`,
              transform: `translateY(-50%) ${
                isScrolling 
                  ? scrollDirection === 'down' 
                    ? 'rotate(8deg) translateX(2px)' 
                    : 'rotate(-3deg) translateX(-1px)'
                  : 'rotate(0deg)'
              }`,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {/* Quill Feather */}
            <div className="relative">
              {/* Quill Shaft */}
              <div 
                className="absolute w-1 bg-gradient-to-b from-amber-800 to-amber-900 rounded-full shadow-md"
                style={{
                  height: '32px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)'
                }}
              />
              
              {/* Quill Tip */}
              <div 
                className="absolute w-0.5 h-2 bg-gradient-to-b from-gray-700 to-gray-900 rounded-full"
                style={{
                  bottom: '-2px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              />
              
              {/* Feather Barbs */}
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                {/* Left side barbs */}
                <div className="absolute">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={`left-${i}`}
                      className="absolute bg-gradient-to-l from-amber-700/80 to-amber-600/60 rounded-full shadow-sm"
                      style={{
                        width: `${8 - i * 1.2}px`,
                        height: '1px',
                        top: `${i * 2}px`,
                        left: `-${4 + i * 0.5}px`,
                        transform: `rotate(${-30 + i * -5}deg)`,
                        opacity: 0.8 - i * 0.1
                      }}
                    />
                  ))}
                </div>
                
                {/* Right side barbs */}
                <div className="absolute">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={`right-${i}`}
                      className="absolute bg-gradient-to-r from-amber-700/80 to-amber-600/60 rounded-full shadow-sm"
                      style={{
                        width: `${8 - i * 1.2}px`,
                        height: '1px',
                        top: `${i * 2}px`,
                        right: `-${4 + i * 0.5}px`,
                        transform: `rotate(${30 + i * 5}deg)`,
                        opacity: 0.8 - i * 0.1
                      }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Scrolling Glow Effect */}
              {isScrolling && (
                <>
                  <div 
                    className="absolute -inset-2 bg-amber-400/20 rounded-full blur-sm victorian-glow"
                  />
                  {/* Ink Squirt Effect - only when scrolling down */}
                  {scrollDirection === 'down' && (
                    <div 
                      className="absolute bg-gradient-to-b from-amber-900/60 via-amber-800/40 to-transparent"
                      style={{
                        width: '3px',
                        height: '30px',
                        left: '50%',
                        top: '100%',
                        transform: 'translateX(-50%)',
                        borderRadius: '0 0 50% 50%',
                        animation: 'ink-drip 0.5s ease-out forwards',
                      }}
                    />
                  )}
                </>
              )}
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div 
            className="absolute left-0 top-0 w-full bg-gradient-to-b from-amber-400/40 to-amber-500/60 rounded-full transition-all duration-200"
            style={{
              height: `${scrollProgress}%`,
              boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.2)'
            }}
          />
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute -right-1 top-8">
          <div className="w-1 h-1 bg-amber-600/60 rounded-full" />
        </div>
        <div className="absolute -right-1 bottom-8">
          <div className="w-1 h-1 bg-amber-600/60 rounded-full" />
        </div>
        
        {/* Ink Drops along the track */}
        {inkDrops.map(drop => (
          <div
            key={drop.id}
            className="absolute w-2 h-2 bg-amber-900/60 rounded-full"
            style={{
              top: `${10 + (drop.y * 0.8)}%`,
              left: '50%',
              transform: 'translateX(-50%)',
              animation: 'fade-out 2s ease-out forwards',
            }}
          />
        ))}
      </div>
    </div>
  );
}