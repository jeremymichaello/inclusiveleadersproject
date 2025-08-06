import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'wouter';
import victorianPenImage from '@assets/880e3004-4063-4484-99c5-aa99c451504f_1754436004483.png';

interface ModuleHorizontalScrollbarProps {
  totalSections: number;
  currentSection?: number;
  onSectionChange?: (index: number) => void;
  sectionNames?: string[];
}

export default function ModuleHorizontalScrollbar({ 
  totalSections, 
  currentSection = 0, 
  onSectionChange, 
  sectionNames = [] 
}: ModuleHorizontalScrollbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [location] = useLocation();
  const trackRef = useRef<HTMLDivElement>(null);
  
  // Only show on module pages
  const isModulePage = location.startsWith('/module/');
  
  useEffect(() => {
    if (!isModulePage) return;
    
    // Set progress based on current section
    const progress = totalSections > 0 ? (currentSection / (totalSections - 1)) * 100 : 0;
    setScrollProgress(Math.min(100, Math.max(0, progress)));
  }, [isModulePage, currentSection, totalSections]);
  
  // Handle mouse move for dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !trackRef.current || !onSectionChange) return;
      
      const rect = trackRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      
      setScrollProgress(percentage);
      const targetSection = Math.round((percentage / 100) * (totalSections - 1));
      onSectionChange(targetSection);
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
  }, [isDragging, totalSections, onSectionChange]);
  
  if (!isModulePage) {
    return null;
  }
  
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSectionChange || isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    
    // Calculate which section index to jump to
    const targetSection = Math.round((percentage / 100) * (totalSections - 1));
    onSectionChange(targetSection);
  };
  
  const handlePenMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setIsScrolling(true);
  };
  
  return (
    <div 
      ref={trackRef}
      className="fixed bottom-8 left-24 right-24 h-10 z-[9999]"
      onClick={handleTrackClick}
      style={{
        cursor: isDragging ? 'grabbing' : 'pointer',
        backgroundColor: 'rgba(255, 248, 230, 0.8)',
        borderRadius: '8px',
        border: '3px solid rgba(139, 69, 19, 0.8)',
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.5)'
      }}
    >
      {/* Track Background */}
      <div className="relative h-full w-full overflow-hidden rounded-lg">
        {/* Ornate Victorian Track Pattern */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(139, 69, 19, 0.3) 0%, rgba(93, 46, 15, 0.6) 50%, rgba(139, 69, 19, 0.3) 100%)',
            backgroundImage: `
              repeating-linear-gradient(90deg, 
                transparent 0px, 
                transparent 4px, 
                rgba(93, 46, 15, 0.4) 4px, 
                rgba(93, 46, 15, 0.4) 6px
              )
            `
          }}
        />
        
        {/* Section Markers */}
        {Array.from({ length: totalSections }).map((_, index) => (
          <div
            key={index}
            className="absolute top-1/2 transform -translate-y-1/2 w-2 h-6 rounded-full"
            style={{
              left: `${(index / (totalSections - 1)) * 100}%`,
              backgroundColor: index <= currentSection ? '#8B4513' : 'rgba(139, 69, 19, 0.3)',
              border: '1px solid #5D2E0F',
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}
          />
        ))}
        
        {/* Victorian Pen Cursor */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 pointer-events-none transition-all duration-300"
          style={{
            left: `${scrollProgress}%`,
            transform: 'translate(-50%, -50%)',
            width: '32px',
            height: '32px',
            zIndex: 10
          }}
        >
          <img
            src={victorianPenImage}
            alt="Victorian Pen"
            className="w-full h-full object-contain"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6)) sepia(20%) saturate(150%) hue-rotate(15deg)',
              transform: isDragging ? 'scale(1.2)' : 'scale(1)',
              transition: 'transform 0.2s ease'
            }}
            onMouseDown={handlePenMouseDown}
          />
        </div>
        
        {/* Progress Fill */}
        <div
          className="absolute top-0 left-0 h-full transition-all duration-300 rounded-lg"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, rgba(139, 69, 19, 0.4) 0%, rgba(184, 134, 89, 0.6) 100%)',
            boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.3)'
          }}
        />
      </div>
      
      {/* Section Label Tooltip */}
      {currentSection < sectionNames.length && sectionNames[currentSection] && (
        <div
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap"
          style={{
            backgroundColor: 'rgba(255, 248, 230, 0.95)',
            border: '2px solid #8B4513',
            color: '#5D2E0F',
            fontFamily: 'Playfair Display, serif',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            opacity: isScrolling ? 1 : 0,
            transition: 'opacity 0.3s ease'
          }}
        >
          {sectionNames[currentSection]}
        </div>
      )}
      
      {/* Victorian Ornaments at the Ends */}
      <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-amber-800 text-lg font-bold">‹</div>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-amber-800 text-lg font-bold">›</div>
    </div>
  );
}