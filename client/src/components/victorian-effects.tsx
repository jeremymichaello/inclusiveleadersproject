/**
 * Victorian Visual Effects Library
 * Stunning visual enhancements for an immersive experience
 */

import { useEffect, useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';

// Parallax Background Effect
export function VictorianParallax({ 
  children, 
  speed = 0.5 
}: { 
  children: React.ReactNode;
  speed?: number;
}) {
  const [offset, setOffset] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * speed);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);
  
  return (
    <div 
      className="relative"
      style={{ transform: `translateY(${offset}px)` }}
    >
      {children}
    </div>
  );
}

// Glowing Text Effect
export function GlowingText({ 
  text, 
  className = "" 
}: { 
  text: string;
  className?: string;
}) {
  return (
    <span 
      className={`relative inline-block ${className}`}
      style={{
        textShadow: `
          0 0 10px rgba(255, 215, 0, 0.8),
          0 0 20px rgba(255, 215, 0, 0.6),
          0 0 30px rgba(255, 215, 0, 0.4),
          0 0 40px rgba(255, 215, 0, 0.2)
        `,
        animation: 'textGlow 2s ease-in-out infinite alternate'
      }}
    >
      {text}
    </span>
  );
}

// Floating Particles Effect
export function FloatingParticles({ count = 20 }) {
  const particles = useRef<Array<{
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
  }>>([]);
  
  useEffect(() => {
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }));
  }, [count]);
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.current.map((particle, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        >
          <Sparkles 
            className="text-amber-500/20"
            style={{ 
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              filter: 'blur(1px)'
            }}
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-30px) translateX(10px) rotate(90deg);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-50px) translateX(-10px) rotate(180deg);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-30px) translateX(5px) rotate(270deg);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
}

// Typewriter Effect
export function TypewriterText({ 
  text, 
  speed = 100,
  className = ""
}: { 
  text: string;
  speed?: number;
  className?: string;
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);
  
  return (
    <span className={className}>
      {displayedText}
      {currentIndex < text.length && (
        <span className="animate-pulse">|</span>
      )}
    </span>
  );
}

// Magnetic Button Effect
export function MagneticButton({ 
  children, 
  className = "",
  onClick
}: { 
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const x = (e.clientX - centerX) * 0.1;
    const y = (e.clientY - centerY) * 0.1;
    
    setPosition({ x, y });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  
  return (
    <button
      ref={buttonRef}
      className={`relative transition-transform ${className}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// Ripple Effect
export function RippleEffect({ 
  color = 'rgba(255, 215, 0, 0.5)' 
}: { 
  color?: string;
}) {
  const [ripples, setRipples] = useState<Array<{
    x: number;
    y: number;
    id: number;
  }>>([]);
  
  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    setRipples(prev => [...prev, { x, y, id }]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 1000);
  };
  
  return (
    <div 
      className="absolute inset-0 overflow-hidden"
      onClick={handleClick}
    >
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute rounded-full"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '2px',
            height: '2px',
            backgroundColor: color,
            animation: 'ripple 1s ease-out'
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          to {
            width: 200px;
            height: 200px;
            margin-left: -100px;
            margin-top: -100px;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Gradient Border Animation
export function AnimatedBorder({ 
  children,
  className = ""
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative p-[3px] ${className}`}>
      <div 
        className="absolute inset-0 rounded-lg"
        style={{
          background: 'linear-gradient(45deg, #FFD700, #8B4513, #FFD700, #8B4513)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 3s ease infinite'
        }}
      />
      <div className="relative bg-white rounded-lg">
        {children}
      </div>
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}

// 3D Card Tilt Effect
export function Card3D({ 
  children,
  className = ""
}: { 
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    const tiltX = (y - 0.5) * 20;
    const tiltY = (x - 0.5) * -20;
    
    setTransform(`perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.05)`);
  };
  
  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0) rotateY(0) scale(1)');
  };
  
  return (
    <div
      ref={cardRef}
      className={`transition-transform duration-200 ${className}`}
      style={{
        transform,
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

// Confetti Effect for celebrations
export function VictorianConfetti({ active }: { active: boolean }) {
  if (!active) return null;
  
  const colors = ['#FFD700', '#8B4513', '#FFF8E6', '#5D2E0F'];
  const confettiCount = 50;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: confettiCount }).map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            width: '10px',
            height: '10px',
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animation: `confettiFall ${3 + Math.random() * 2}s linear`,
            animationDelay: `${Math.random() * 2}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
      <style jsx>{`
        @keyframes confettiFall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default {
  VictorianParallax,
  GlowingText,
  FloatingParticles,
  TypewriterText,
  MagneticButton,
  RippleEffect,
  AnimatedBorder,
  Card3D,
  VictorianConfetti
};