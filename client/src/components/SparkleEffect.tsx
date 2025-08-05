import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

interface SparkleEffectProps {
  className?: string;
  sparkCount?: number;
  sparkColor?: string;
}

export function SparkleEffect({ 
  className = "", 
  sparkCount = 3,
  sparkColor = "rgba(255, 215, 0, 1)" // Gold color for sparks
}: SparkleEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Create a new spark particle
    const createParticle = (): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 0.5 + Math.random() * 1.5;
      const life = 30 + Math.random() * 30;
      
      return {
        x: canvas.width / 2 + (Math.random() - 0.5) * canvas.width * 0.8,
        y: canvas.height / 2 + (Math.random() - 0.5) * canvas.height * 0.8,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - Math.random() * 0.5, // Slight upward bias
        life: life,
        maxLife: life,
        size: 1 + Math.random() * 2
      };
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly add new particles
      if (Math.random() < 0.1 && particlesRef.current.length < sparkCount) {
        particlesRef.current.push(createParticle());
      }

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        // Update particle physics
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.05; // Gravity
        particle.life--;

        // Remove dead particles
        if (particle.life <= 0) return false;

        // Calculate opacity based on life
        const lifeRatio = particle.life / particle.maxLife;
        const opacity = lifeRatio;

        // Draw particle with glow effect
        ctx.save();
        
        // Outer glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = sparkColor;
        
        // Draw the spark
        ctx.globalAlpha = opacity;
        ctx.fillStyle = sparkColor;
        ctx.beginPath();
        
        // Star-shaped spark
        const spikes = 4;
        const outerRadius = particle.size;
        const innerRadius = particle.size * 0.5;
        
        for (let i = 0; i < spikes * 2; i++) {
          const radius = i % 2 === 0 ? outerRadius : innerRadius;
          const angle = (i * Math.PI) / spikes;
          const x = particle.x + Math.cos(angle) * radius;
          const y = particle.y + Math.sin(angle) * radius;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.closePath();
        ctx.fill();
        
        // Add a bright center
        ctx.globalAlpha = opacity * 0.8;
        ctx.fillStyle = 'rgba(255, 255, 255, 1)';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [sparkCount, sparkColor]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ 
        width: '100%', 
        height: '100%',
        zIndex: 25 // Above the buttons but below hover effects
      }}
    />
  );
}