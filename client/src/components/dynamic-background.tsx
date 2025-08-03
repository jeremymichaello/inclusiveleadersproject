import { useEffect, useState } from "react";

interface TimeBasedBackground {
  isDaytime: boolean;
  timeProgress: number; // 0-1 where 0 is midnight, 0.5 is noon
  sunPosition: { x: number; y: number };
  moonPosition: { x: number; y: number };
}

export default function DynamicBackground() {
  const [timeData, setTimeData] = useState<TimeBasedBackground>({
    isDaytime: true,
    timeProgress: 0.5,
    sunPosition: { x: 50, y: 20 },
    moonPosition: { x: 50, y: 80 }
  });

  const calculateTimeData = (): TimeBasedBackground => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;
    
    // Convert to 0-1 scale where 0 is midnight, 0.5 is noon
    const timeProgress = totalMinutes / (24 * 60);
    
    // Define day/night periods
    const isDaytime = hours >= 6 && hours < 20; // 6 AM to 8 PM is daytime
    
    // Calculate sun position (arc across sky during day)
    let sunX, sunY;
    if (hours >= 6 && hours <= 19) {
      // Sun moves from east (left) to west (right) during day
      const dayProgress = (hours - 6 + minutes / 60) / 13; // 0-1 during day (6 AM to 7 PM)
      sunX = 10 + (dayProgress * 80); // 10% to 90% across screen
      sunY = 20 + Math.sin(dayProgress * Math.PI) * -10; // Arc shape, highest at noon
    } else {
      // Sun is below horizon
      sunX = hours < 6 ? -10 : 110; // Off screen east or west
      sunY = 80;
    }
    
    // Calculate moon position (arc across sky during night)
    let moonX, moonY;
    if (hours >= 20 || hours <= 6) {
      // Moon moves across sky during night (8 PM to 6 AM)
      const nightHours = hours >= 20 ? hours - 20 : hours + 4; // 0-10 night scale
      const nightProgress = (nightHours + minutes / 60) / 10; // 0-1 during night
      moonX = 10 + (nightProgress * 80); // 10% to 90% across screen
      moonY = 15 + Math.sin(nightProgress * Math.PI) * -5; // Arc shape
    } else {
      // Moon is below horizon during day
      moonX = 50;
      moonY = 85;
    }
    
    return {
      isDaytime,
      timeProgress,
      sunPosition: { x: sunX, y: sunY },
      moonPosition: { x: moonX, y: moonY }
    };
  };

  useEffect(() => {
    const updateTimeData = () => setTimeData(calculateTimeData());
    
    // Update immediately
    updateTimeData();
    
    // Update every minute
    const interval = setInterval(updateTimeData, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const { isDaytime, sunPosition, moonPosition } = timeData;
  
  // Calculate current hour for color transitions
  const currentHour = new Date().getHours();
  
  // Define color schemes for different times
  const getSkyColors = () => {
    if (currentHour >= 5 && currentHour < 7) {
      // Dawn
      return {
        top: "rgba(255, 94, 77, 0.8)",      // Orange-red
        middle: "rgba(255, 154, 108, 0.7)",  // Light orange
        bottom: "rgba(135, 206, 235, 0.6)"   // Light blue
      };
    } else if (currentHour >= 7 && currentHour < 19) {
      // Day (7 AM to 7 PM)
      return {
        top: "rgba(135, 206, 235, 0.8)",     // Sky blue
        middle: "rgba(176, 224, 230, 0.7)",  // Powder blue
        bottom: "rgba(240, 248, 255, 0.6)"   // Alice blue
      };
    } else if (currentHour >= 19 && currentHour < 21) {
      // Dusk (7 PM to 9 PM)
      return {
        top: "rgba(147, 112, 219, 0.8)",     // Medium slate blue
        middle: "rgba(255, 140, 0, 0.7)",    // Dark orange
        bottom: "rgba(255, 69, 0, 0.6)"      // Red orange
      };
    } else {
      // Night
      return {
        top: "rgba(25, 25, 112, 0.9)",       // Midnight blue
        middle: "rgba(72, 61, 139, 0.8)",    // Dark slate blue
        bottom: "rgba(123, 104, 238, 0.7)"   // Medium slate blue
      };
    }
  };

  const skyColors = getSkyColors();

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Sky gradient background */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: `linear-gradient(180deg, 
            ${skyColors.top} 0%, 
            ${skyColors.middle} 50%, 
            ${skyColors.bottom} 100%
          )`
        }}
      />
      
      {/* Stars (visible during night) */}
      {!isDaytime && (
        <div className="absolute inset-0">
          {/* Multiple layers of twinkling stars */}
          <div 
            className="absolute inset-0 opacity-80"
            style={{
              background: `
                radial-gradient(1px 1px at 20% 30%, white, transparent),
                radial-gradient(1px 1px at 40% 70%, rgba(255,255,255,0.8), transparent),
                radial-gradient(1px 1px at 90% 40%, rgba(255,255,255,0.6), transparent),
                radial-gradient(1px 1px at 70% 15%, white, transparent),
                radial-gradient(1px 1px at 15% 80%, rgba(255,255,255,0.7), transparent),
                radial-gradient(1px 1px at 80% 85%, rgba(255,255,255,0.9), transparent)
              `,
              backgroundSize: '200px 200px',
              animation: 'twinkle 4s ease-in-out infinite alternate'
            }}
          />
        </div>
      )}
      
      {/* Sun */}
      <div 
        className={`absolute w-16 h-16 rounded-full transition-all duration-1000 ease-in-out ${
          isDaytime ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${sunPosition.x}%`,
          top: `${sunPosition.y}%`,
          background: 'radial-gradient(circle, #FFD700 0%, #FFA500 100%)',
          boxShadow: isDaytime 
            ? '0 0 40px rgba(255, 215, 0, 0.8), 0 0 80px rgba(255, 165, 0, 0.4)'
            : 'none',
          transform: 'translate(-50%, -50%)'
        }}
      >
        {/* Sun rays */}
        {isDaytime && (
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-8 bg-gradient-to-t from-transparent to-yellow-300 opacity-60"
                style={{
                  left: '50%',
                  top: '-16px',
                  transform: `translateX(-50%) rotate(${i * 45}deg)`,
                  transformOrigin: 'center 48px'
                }}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Moon */}
      <div 
        className={`absolute w-12 h-12 rounded-full transition-all duration-1000 ease-in-out ${
          !isDaytime ? 'opacity-100' : 'opacity-20'
        }`}
        style={{
          left: `${moonPosition.x}%`,
          top: `${moonPosition.y}%`,
          background: 'radial-gradient(circle at 30% 30%, #F5F5DC 0%, #E6E6FA 100%)',
          boxShadow: !isDaytime 
            ? '0 0 30px rgba(245, 245, 220, 0.6), 0 0 60px rgba(245, 245, 220, 0.3)'
            : 'none',
          transform: 'translate(-50%, -50%)'
        }}
      >
        {/* Moon craters */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute w-2 h-2 bg-gray-400 rounded-full opacity-30 top-2 left-2" />
          <div className="absolute w-1 h-1 bg-gray-400 rounded-full opacity-40 top-4 right-3" />
          <div className="absolute w-1.5 h-1.5 bg-gray-400 rounded-full opacity-20 bottom-3 left-3" />
        </div>
      </div>
      
      {/* Clouds (subtle, moving slowly) */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-40"
            style={{
              width: `${60 + i * 20}px`,
              height: `${20 + i * 5}px`,
              top: `${20 + i * 15}%`,
              left: `${10 + i * 30}%`,
              animation: `float ${15 + i * 5}s ease-in-out infinite`,
              transform: 'translateX(-50%)'
            }}
          />
        ))}
      </div>
      
      {/* Overlay for content readability */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: isDaytime 
            ? 'rgba(0, 0, 0, 0.1)' 
            : 'rgba(0, 0, 0, 0.3)'
        }}
      />
    </div>
  );
}