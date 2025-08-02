import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
  delay: number;
}

interface ConstellationLine {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  length: number;
  angle: number;
}

export default function Starfield() {
  const [stars, setStars] = useState<Star[]>([]);
  const [constellationLines, setConstellationLines] = useState<ConstellationLine[]>([]);

  useEffect(() => {
    // Generate professional number of stars (not overwhelming)
    const generateStars = (): Star[] => {
      const starCount = 25; // Conservative number for professional look
      const newStars: Star[] = [];

      for (let i = 0; i < starCount; i++) {
        // Distribute stars more in upper portions of screen
        const yBias = Math.random() < 0.6 ? Math.random() * 0.7 : Math.random();
        
        newStars.push({
          id: i,
          x: Math.random() * 100, // Percentage
          y: yBias * 100, // Percentage with upper bias
          size: Math.random() < 0.1 ? 'large' : Math.random() < 0.3 ? 'medium' : 'small',
          delay: Math.random() * 8, // Stagger animations
        });
      }

      return newStars;
    };

    // Generate subtle constellation lines connecting some stars
    const generateConstellationLines = (stars: Star[]): ConstellationLine[] => {
      const lines: ConstellationLine[] = [];
      const lineCount = 3; // Very few lines for subtlety

      for (let i = 0; i < lineCount && i < stars.length - 1; i++) {
        const star1 = stars[i];
        const star2 = stars[i + Math.floor(Math.random() * 5) + 1]; // Connect to nearby star

        if (star2) {
          const dx = star2.x - star1.x;
          const dy = star2.y - star1.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);

          // Only create lines for stars that are reasonably close
          if (length < 30) {
            lines.push({
              id: i,
              x1: star1.x,
              y1: star1.y,
              x2: star2.x,
              y2: star2.y,
              length,
              angle,
            });
          }
        }
      }

      return lines;
    };

    const newStars = generateStars();
    setStars(newStars);
    setConstellationLines(generateConstellationLines(newStars));
  }, []);

  return (
    <div className="starfield" aria-hidden="true">
      {/* Constellation lines */}
      {constellationLines.map((line) => (
        <div
          key={`line-${line.id}`}
          className="constellation-line"
          style={{
            left: `${line.x1}%`,
            top: `${line.y1}%`,
            width: `${line.length}%`,
            transform: `rotate(${line.angle}deg)`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`star star-${star.size}`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}