
import { useEffect, useState } from "react";

interface TimeBasedBackground {
  isDaytime: boolean;
  timeProgress: number; // 0-1 where 0 is midnight, 0.5 is noon
  sunPosition: { x: number; y: number };
  moonPosition: { x: number; y: number };
}

type BackgroundTheme = 'pastoral' | 'dynamic' | 'enhanced' | 'professional';

interface UnifiedBackgroundProps {
  theme?: BackgroundTheme;
  showPastoralElements?: boolean;
  showStars?: boolean;
  showClouds?: boolean;
  showGroundElements?: boolean;
  opacity?: number;
}

export default function UnifiedBackground({
  theme = 'enhanced',
  showPastoralElements = true,
  showStars = true,
  showClouds = true,
  showGroundElements = true,
  opacity = 1
}: UnifiedBackgroundProps) {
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
      sunY = theme === 'enhanced' ? 15 + Math.sin(dayProgress * Math.PI) * -8 : 20 + Math.sin(dayProgress * Math.PI) * -10;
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
      moonY = theme === 'enhanced' ? 12 + Math.sin(nightProgress * Math.PI) * -6 : 15 + Math.sin(nightProgress * Math.PI) * -5;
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
  }, [theme]);

  const { isDaytime, sunPosition, moonPosition } = timeData;
  
  // Calculate current hour for color transitions
  const currentHour = new Date().getHours();
  
  // Define color schemes for different times and themes
  const getSkyColors = () => {
    if (theme === 'professional') {
      // Clean, professional static gradient
      return {
        top: "rgba(51, 65, 85, 0.95)",        // Slate 600
        middle: "rgba(71, 85, 105, 0.9)",     // Slate 500  
        bottom: "rgba(100, 116, 139, 0.85)"   // Slate 400
      };
    }
    
    if (theme === 'pastoral') {
      return {
        top: "rgba(135, 206, 235, 0.95)",     /* Sky blue top */
        middle: "rgba(176, 224, 230, 0.9)",   /* Powder blue */
        bottom: "rgba(240, 248, 255, 0.85)"   /* Alice blue */
      };
    }
    
    if (currentHour >= 5 && currentHour < 7) {
      // Dawn
      return theme === 'enhanced' ? {
        top: "rgba(255, 182, 193, 0.9)",      // Light pink
        middle: "rgba(255, 218, 185, 0.8)",   // Peach puff  
        bottom: "rgba(255, 239, 213, 0.7)"    // Papaya whip
      } : {
        top: "rgba(255, 94, 77, 0.8)",        // Orange-red
        middle: "rgba(255, 154, 108, 0.7)",   // Light orange
        bottom: "rgba(135, 206, 235, 0.6)"    // Light blue
      };
    } else if (currentHour >= 7 && currentHour < 19) {
      // Day (7 AM to 7 PM)
      return {
        top: "rgba(135, 206, 250, 0.95)",     // Light sky blue
        middle: "rgba(173, 216, 230, 0.9)",   // Light blue
        bottom: "rgba(240, 248, 255, 0.85)"   // Alice blue
      };
    } else if (currentHour >= 19 && currentHour < 21) {
      // Dusk (7 PM to 9 PM)
      return theme === 'enhanced' ? {
        top: "rgba(75, 0, 130, 0.85)",        // Indigo
        middle: "rgba(255, 140, 0, 0.8)",     // Dark orange
        bottom: "rgba(255, 165, 0, 0.75)"     // Orange
      } : {
        top: "rgba(147, 112, 219, 0.8)",      // Medium slate blue
        middle: "rgba(255, 140, 0, 0.7)",     // Dark orange
        bottom: "rgba(255, 69, 0, 0.6)"       // Red orange
      };
    } else {
      // Night
      return {
        top: "rgba(25, 25, 112, 0.95)",       // Midnight blue
        middle: "rgba(72, 61, 139, 0.9)",     // Dark slate blue
        bottom: "rgba(123, 104, 238, 0.8)"    // Medium slate blue
      };
    }
  };

  const skyColors = getSkyColors();

  const renderStars = () => {
    if (!showStars || !(!isDaytime) || theme === 'pastoral' || theme === 'professional') return null;

    if (theme === 'enhanced') {
      return (
        <div className="absolute inset-0">
          {/* Multiple layers of magical twinkling stars */}
          <div 
            className="absolute inset-0 opacity-90"
            style={{
              background: `
                radial-gradient(2px 2px at 15% 25%, rgba(255,255,255,0.9), transparent),
                radial-gradient(1px 1px at 25% 40%, rgba(255,255,255,0.8), transparent),
                radial-gradient(3px 3px at 45% 15%, rgba(255,255,255,1), transparent),
                radial-gradient(1px 1px at 55% 35%, rgba(255,255,255,0.7), transparent),
                radial-gradient(2px 2px at 75% 20%, rgba(255,255,255,0.9), transparent),
                radial-gradient(1px 1px at 85% 45%, rgba(255,255,255,0.8), transparent),
                radial-gradient(2px 2px at 20% 60%, rgba(255,255,255,0.85), transparent),
                radial-gradient(1px 1px at 40% 80%, rgba(255,255,255,0.75), transparent),
                radial-gradient(3px 3px at 65% 70%, rgba(255,255,255,0.95), transparent),
                radial-gradient(1px 1px at 80% 85%, rgba(255,255,255,0.8), transparent)
              `,
              backgroundSize: '300px 300px, 200px 200px, 400px 400px, 250px 250px, 350px 350px, 180px 180px, 320px 320px, 220px 220px, 380px 380px, 160px 160px',
              animation: 'twinkle 3s ease-in-out infinite alternate, slowTwinkle 5s ease-in-out infinite alternate-reverse'
            }}
          />
          
          {/* Constellation patterns */}
          <div className="absolute inset-0 opacity-60">
            {/* Big Dipper */}
            <div className="absolute top-[20%] right-[25%]">
              <div className="absolute w-1 h-1 bg-white rounded-full top-0 left-0"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-2 left-4"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-4 left-8"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-6 left-12"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-8 left-8"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-10 left-4"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-12 left-0"></div>
            </div>
            
            {/* Orion's Belt */}
            <div className="absolute top-[40%] left-[30%]">
              <div className="absolute w-1 h-1 bg-white rounded-full top-0 left-0"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-1 left-3"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-2 left-6"></div>
            </div>
          </div>
          
          {/* Floating fireflies */}
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={`firefly-${i}`}
                className="absolute w-1 h-1 bg-yellow-300 rounded-full opacity-80"
                style={{
                  left: `${20 + (i * 10)}%`,
                  top: `${60 + Math.sin(i * 2) * 15}%`,
                  animation: `float 4s ease-in-out infinite ${i * 0.5}s, starTwinkle 2s ease-in-out infinite ${i * 0.3}s`
                }}
              >
                <div className="absolute inset-0 bg-yellow-200 rounded-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Dynamic theme stars
    return (
      <div className="absolute inset-0">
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
    );
  };

  const renderSun = () => {
    // Don't render sun for professional theme
    if (theme === 'professional') return null;
    
    if (theme === 'enhanced') {
      return (
        <div 
          className={`absolute transition-all duration-2000 ease-in-out z-10 ${
            isDaytime ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            left: `${sunPosition.x}%`,
            top: `${sunPosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {/* Sun body */}
          <div 
            className="w-24 h-24 rounded-full relative"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #FFFF99 0%, #FFD700 30%, #FFA500 70%, #FF8C00 100%)',
              boxShadow: isDaytime 
                ? '0 0 80px rgba(255, 215, 0, 1), 0 0 160px rgba(255, 165, 0, 0.8), 0 0 240px rgba(255, 140, 0, 0.5)'
                : 'none',
            }}
          />

          {/* Animated sun rays */}
          {isDaytime && (
            <div className="absolute inset-0">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="absolute origin-center"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) rotate(${i * 22.5}deg)`,
                    animation: `spin 20s linear infinite ${i * 0.1}s`
                  }}
                >
                  <div 
                    className="w-2 h-16 bg-gradient-to-t from-transparent via-yellow-300 to-yellow-200 opacity-80 rounded-full"
                    style={{
                      marginTop: '-48px'
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Dynamic theme sun
    return (
      <div 
        className={`absolute w-20 h-20 rounded-full transition-all duration-1000 ease-in-out z-10 ${
          isDaytime ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${sunPosition.x}%`,
          top: `${sunPosition.y}%`,
          background: 'radial-gradient(circle, #FFD700 20%, #FFA500 70%, #FF8C00 100%)',
          boxShadow: isDaytime 
            ? '0 0 60px rgba(255, 215, 0, 1), 0 0 120px rgba(255, 165, 0, 0.7), 0 0 180px rgba(255, 140, 0, 0.4)'
            : 'none',
          transform: 'translate(-50%, -50%)'
        }}
      >
        {/* Sun rays */}
        {isDaytime && (
          <div className="absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-12 bg-gradient-to-t from-transparent via-yellow-300 to-yellow-200 opacity-80"
                style={{
                  left: '50%',
                  top: '-24px',
                  transform: `translateX(-50%) rotate(${i * 30}deg)`,
                  transformOrigin: 'center 64px'
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderMoon = () => {
    // Don't render moon for professional theme
    if (theme === 'professional') return null;
    
    if (theme === 'enhanced') {
      return (
        <div 
          className={`absolute transition-all duration-2000 ease-in-out ${
            !isDaytime ? 'opacity-100' : 'opacity-20'
          }`}
          style={{
            left: `${moonPosition.x}%`,
            top: `${moonPosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {/* Moon body */}
          <div 
            className="w-16 h-16 rounded-full relative"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #F5F5DC 0%, #E6E6FA 50%, #D8BFD8 100%)',
              boxShadow: !isDaytime 
                ? '0 0 40px rgba(245, 245, 220, 0.8), 0 0 80px rgba(245, 245, 220, 0.4)'
                : 'none',
            }}
          >
            {/* Moon face */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Sleepy eyes */}
              <div className="absolute top-4 left-4 w-3 h-1 bg-gray-600 rounded-full"></div>
              <div className="absolute top-4 right-4 w-3 h-1 bg-gray-600 rounded-full"></div>
              {/* Peaceful smile */}
              <div 
                className="absolute top-8 left-1/2 transform -translate-x-1/2 w-6 h-3 border-2 border-gray-600 rounded-b-full"
                style={{ borderTop: 'none' }}
              ></div>
              {/* Moon spots/craters */}
              <div className="absolute top-5 left-6 w-1.5 h-1.5 bg-gray-400 rounded-full opacity-40"></div>
              <div className="absolute top-7 right-5 w-1 h-1 bg-gray-400 rounded-full opacity-30"></div>
              <div className="absolute bottom-4 left-5 w-2 h-1.5 bg-gray-400 rounded-full opacity-35"></div>
            </div>
            
            {/* Moon glow effect */}
            <div className="absolute inset-0 rounded-full border-2 border-yellow-200 opacity-30 animate-pulse"></div>
          </div>
        </div>
      );
    }

    // Dynamic theme moon
    return (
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
    );
  };

  const renderClouds = () => {
    if (!showClouds || theme === 'professional') return null;

    const cloudOpacity = theme === 'pastoral' ? 'opacity-60' : (isDaytime ? 'opacity-90' : 'opacity-30');
    const animationStyle = theme === 'enhanced' ? 'float 6s ease-in-out infinite' : undefined;

    return (
      <div className={`absolute inset-0 z-5 transition-opacity duration-2000 ${cloudOpacity}`}>
        {/* Cloud 1 */}
        <div 
          className="absolute top-[12%] left-[15%] transform -translate-x-1/2"
          style={{ animation: animationStyle }}
        >
          <div className="relative">
            <div className="w-20 h-12 bg-white rounded-full opacity-95 shadow-lg" />
            <div className="absolute -top-4 -left-4 w-16 h-10 bg-white rounded-full opacity-85" />
            <div className="absolute -top-3 left-12 w-14 h-8 bg-white rounded-full opacity-80" />
            <div className="absolute top-2 left-16 w-10 h-6 bg-white rounded-full opacity-75" />
          </div>
        </div>
        
        {/* Cloud 2 */}
        <div 
          className="absolute top-[20%] left-[60%] transform -translate-x-1/2"
          style={{ animation: animationStyle ? `float 8s ease-in-out infinite 1s` : undefined }}
        >
          <div className="relative">
            <div className="w-24 h-14 bg-white rounded-full opacity-90 shadow-lg" />
            <div className="absolute -top-5 -left-5 w-18 h-11 bg-white rounded-full opacity-80" />
            <div className="absolute -top-4 left-14 w-16 h-9 bg-white rounded-full opacity-75" />
          </div>
        </div>
        
        {/* Cloud 3 */}
        <div 
          className="absolute top-[30%] left-[85%] transform -translate-x-1/2"
          style={{ animation: animationStyle ? `float 7s ease-in-out infinite 2s` : undefined }}
        >
          <div className="relative">
            <div className="w-16 h-10 bg-white rounded-full opacity-85 shadow-lg" />
            <div className="absolute -top-3 -left-3 w-12 h-8 bg-white rounded-full opacity-75" />
            <div className="absolute top-1 left-10 w-8 h-5 bg-white rounded-full opacity-70" />
          </div>
        </div>

        {/* Beautiful cloud on left side (enhanced theme) */}
        {theme === 'enhanced' && (
          <div className="absolute top-[20%] left-[10%]" style={{ animation: 'float 6s ease-in-out infinite' }}>
            <div className="relative">
              <div className="w-32 h-20 bg-white rounded-full opacity-90 shadow-lg"></div>
              <div className="absolute -top-4 left-8 w-20 h-16 bg-white rounded-full opacity-85"></div>
              <div className="absolute -top-2 left-16 w-16 h-12 bg-white rounded-full opacity-80"></div>
              <div className="absolute top-2 left-24 w-12 h-10 bg-white rounded-full opacity-75"></div>
              <div className="absolute top-6 -left-4 w-18 h-14 bg-white rounded-full opacity-80"></div>
              <div className="absolute top-4 left-4 w-14 h-10 bg-white rounded-full opacity-70"></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderGround = () => {
    if (!showGroundElements || theme === 'professional') return null;

    return (
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        {/* Distant hills */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background: `linear-gradient(180deg, 
              rgba(144, 238, 144, 0.4) 0%,    /* Light green hills */
              rgba(154, 205, 50, 0.5) 50%,    /* Yellow green */
              rgba(107, 142, 35, 0.6) 100%    /* Olive drab */
            )`,
            clipPath: theme === 'enhanced' 
              ? 'polygon(0 85%, 15% 60%, 30% 75%, 50% 45%, 70% 70%, 85% 40%, 100% 65%, 100% 100%, 0% 100%)'
              : 'polygon(0 80%, 15% 60%, 30% 70%, 50% 50%, 70% 65%, 85% 45%, 100% 60%, 100% 100%, 0% 100%)'
          }}
        />
        
        {/* Foreground field */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-full"
          style={{
            background: `linear-gradient(180deg, 
              rgba(173, 255, 47, 0.4) 0%,     /* Green yellow */
              rgba(127, 255, 0, 0.5) 30%,     /* Chartreuse */
              rgba(85, 107, 47, 0.7) 100%     /* Dark olive green */
            )`
          }}
        />
        
        {/* Grass texture */}
        {theme === 'enhanced' && (
          <div className="absolute bottom-0 left-0 right-0 h-full opacity-25">
            {[...Array(40)].map((_, i) => (
              <div
                key={`grass-${i}`}
                className="absolute bottom-0 w-0.5 bg-green-600 rounded-t-full"
                style={{
                  left: `${i * 2.5}%`,
                  height: `${8 + Math.sin(i * 0.5) * 4}px`,
                  transform: `rotate(${Math.sin(i * 0.7) * 10}deg)`
                }}
              />
            ))}
          </div>
        )}
        
        {/* Field texture overlay for pastoral */}
        {theme === 'pastoral' && (
          <div 
            className="absolute bottom-0 left-0 right-0 h-full opacity-20"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  rgba(0, 100, 0, 0.1) 2px,
                  transparent 4px,
                  transparent 8px
                ),
                repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  rgba(0, 100, 0, 0.05) 1px,
                  transparent 2px,
                  transparent 20px
                )
              `
            }}
          />
        )}
        
        {/* Cartoon flowers for enhanced theme */}
        {theme === 'enhanced' && (
          <div className="absolute bottom-0 left-0 right-0 h-full">
            {[...Array(12)].map((_, i) => (
              <div
                key={`flower-${i}`}
                className="absolute bottom-2"
                style={{
                  left: `${15 + (i * 6)}%`,
                  animation: `float 4s ease-in-out infinite ${i * 0.3}s`
                }}
              >
                {/* Flower stem */}
                <div className="w-0.5 h-4 bg-green-500 rounded-full mx-auto"></div>
                {/* Flower petals */}
                <div className="relative -mt-1">
                  <div className="w-2 h-2 bg-pink-400 rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1"></div>
                  <div className="w-2 h-2 bg-pink-400 rounded-full absolute top-1 left-0 transform -translate-x-1/2"></div>
                  <div className="w-2 h-2 bg-pink-400 rounded-full absolute top-1 right-0 transform translate-x-1/2"></div>
                  <div className="w-2 h-2 bg-pink-400 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2"></div>
                  {/* Flower center */}
                  <div className="w-1 h-1 bg-yellow-400 rounded-full absolute top-1 left-1/2 transform -translate-x-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderPastoralTree = () => {
    if (!showPastoralElements || theme !== 'pastoral') return null;

    return (
      <div className="absolute bottom-0 right-[15%] transform translate-x-1/2" style={{ zIndex: 10 }}>
        {/* Complex Tree Trunk with Detailed Bark */}
        <div className="relative">
          {/* Main trunk structure */}
          <div 
            className="w-10 h-40 mx-auto rounded-t-lg"
            style={{
              background: `linear-gradient(90deg, 
                #654321 0%,     /* Dark brown */
                #8B4513 15%,    /* Saddle brown */
                #A0522D 25%,    /* Sienna */
                #CD853F 40%,    /* Sandy brown */
                #DEB887 50%,    /* Burlywood */
                #CD853F 60%,    /* Sandy brown */
                #A0522D 75%,    /* Sienna */
                #8B4513 85%,    /* Saddle brown */
                #654321 100%    /* Dark brown */
              )`
            }}
          />
          
          {/* Detailed bark texture with multiple layers */}
          <div className="absolute inset-0 w-10 h-40 mx-auto overflow-hidden rounded-t-lg">
            {/* Vertical bark lines */}
            <div 
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    0deg,
                    transparent 0px,
                    rgba(0, 0, 0, 0.3) 1px,
                    transparent 2px,
                    transparent 6px
                  ),
                  repeating-linear-gradient(
                    0deg,
                    transparent 0px,
                    rgba(139, 69, 19, 0.4) 3px,
                    transparent 4px,
                    transparent 12px
                  )
                `
              }}
            />
            
            {/* Horizontal bark ridges */}
            <div 
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    transparent 0px,
                    rgba(101, 67, 33, 0.6) 1px,
                    transparent 3px,
                    transparent 18px
                  )
                `
              }}
            />
            
            {/* Bark knots and imperfections */}
            <div className="absolute top-8 left-2 w-3 h-2 bg-amber-900 rounded-full opacity-60"></div>
            <div className="absolute top-16 right-1 w-2 h-3 bg-amber-800 rounded-full opacity-50"></div>
            <div className="absolute top-24 left-1 w-4 h-2 bg-amber-900 rounded-full opacity-40"></div>
            <div className="absolute top-32 right-2 w-2 h-2 bg-amber-800 rounded-full opacity-55"></div>
          </div>
          
          {/* Complex Branch Structure */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            <div className="relative">
              {/* Primary branch - left */}
              <div 
                className="absolute w-2 h-12 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #8B4513, #A0522D)',
                  transform: 'rotate(-35deg)',
                  left: '-8px',
                  top: '0px'
                }}
              />
              
              {/* Primary branch - right */}
              <div 
                className="absolute w-2 h-10 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #8B4513, #A0522D)',
                  transform: 'rotate(25deg)',
                  right: '-6px',
                  top: '2px'
                }}
              />
              
              {/* Secondary branches */}
              <div 
                className="absolute w-1.5 h-8 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #A0522D, #CD853F)',
                  transform: 'rotate(-15deg)',
                  left: '-4px',
                  top: '-4px'
                }}
              />
              
              <div 
                className="absolute w-1.5 h-6 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #A0522D, #CD853F)',
                  transform: 'rotate(45deg)',
                  right: '-2px',
                  top: '-2px'
                }}
              />
              
              {/* Tertiary branches */}
              <div 
                className="absolute w-1 h-5 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(-60deg)',
                  left: '-12px',
                  top: '-8px'
                }}
              />
              
              <div 
                className="absolute w-1 h-4 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(60deg)',
                  right: '-8px',
                  top: '-6px'
                }}
              />
              
              <div 
                className="absolute w-1 h-6 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(10deg)',
                  left: '2px',
                  top: '-10px'
                }}
              />
            </div>
          </div>
          
          {/* Highly Detailed Foliage with Complex Layering */}
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2">
            <div className="relative">
              {/* Base foliage layer */}
              <div 
                className="w-32 h-24 rounded-[60%]"
                style={{
                  background: `radial-gradient(ellipse at 40% 60%, 
                    #228B22 0%,     /* Forest green */
                    #32CD32 25%,    /* Lime green */
                    #9ACD32 50%,    /* Yellow green */
                    #228B22 75%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Overlapping foliage clusters */}
              <div 
                className="absolute -top-8 -left-10 w-24 h-20 rounded-[65%]"
                style={{
                  background: `radial-gradient(ellipse at 60% 70%, 
                    #32CD32 0%,     /* Lime green */
                    #9ACD32 30%,    /* Yellow green */
                    #228B22 70%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-6 -right-8 w-20 h-16 rounded-[70%]"
                style={{
                  background: `radial-gradient(ellipse at 30% 80%, 
                    #9ACD32 0%,     /* Yellow green */
                    #32CD32 40%,    /* Lime green */
                    #228B22 80%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-14 left-4 w-18 h-14 rounded-[75%]"
                style={{
                  background: `radial-gradient(ellipse at 50% 60%, 
                    #90EE90 0%,     /* Light green */
                    #32CD32 35%,    /* Lime green */
                    #228B22 75%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Additional depth layers */}
              <div 
                className="absolute top-2 -left-6 w-16 h-14 rounded-[80%]"
                style={{
                  background: `radial-gradient(ellipse at 70% 40%, 
                    #32CD32 0%,     /* Lime green */
                    #228B22 50%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute top-6 right-2 w-18 h-16 rounded-[85%]"
                style={{
                  background: `radial-gradient(ellipse at 20% 30%, 
                    #ADFF2F 0%,     /* Green yellow */
                    #32CD32 40%,    /* Lime green */
                    #228B22 80%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-2 left-8 w-14 h-12 rounded-[90%]"
                style={{
                  background: `radial-gradient(ellipse at 80% 20%, 
                    #98FB98 0%,     /* Pale green */
                    #32CD32 45%,    /* Lime green */
                    #228B22 85%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Fine detail clusters */}
              <div 
                className="absolute top-8 left-2 w-10 h-8 rounded-[95%]"
                style={{
                  background: `radial-gradient(ellipse, 
                    #7CFC00 0%,     /* Lawn green */
                    #32CD32 60%,    /* Lime green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute top-4 right-6 w-8 h-10 rounded-[100%]"
                style={{
                  background: `radial-gradient(ellipse, 
                    #90EE90 0%,     /* Light green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
            </div>
          </div>
          
          {/* Enhanced Apple Distribution with Varied Sizes */}
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            {/* Large apples */}
            <div className="absolute top-6 left-10 w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-300 rounded-full opacity-80"></div>
            </div>
            <div className="absolute top-12 left-6 w-3 h-3 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-400 rounded-full opacity-80"></div>
            </div>
            <div className="absolute top-4 right-8 w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-300 rounded-full opacity-80"></div>
            </div>
            
            {/* Medium apples */}
            <div className="absolute top-16 right-10 w-2.5 h-2.5 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-400 rounded-full opacity-70"></div>
            </div>
            <div className="absolute top-8 left-14 w-2.5 h-2.5 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-300 rounded-full opacity-70"></div>
            </div>
            <div className="absolute top-14 right-6 w-2.5 h-2.5 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-500 rounded-full opacity-70"></div>
            </div>
            
            {/* Small apples */}
            <div className="absolute top-2 left-12 w-2 h-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-10 right-12 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm"></div>
            <div className="absolute top-18 left-8 w-2 h-2 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-4 w-2 h-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-20 right-14 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm"></div>
            
            {/* Apple stems */}
            <div className="absolute top-5 left-11.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
            <div className="absolute top-11 left-7.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
            <div className="absolute top-3 right-7.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
          </div>
          
          {/* Fallen apples on ground */}
          <div className="absolute top-40 left-1/2 transform -translate-x-1/2">
            <div className="absolute left-2 w-2 h-2 bg-gradient-to-br from-red-300 to-red-500 rounded-full shadow-sm opacity-80"></div>
            <div className="absolute right-4 w-1.5 h-1.5 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm opacity-70"></div>
            <div className="absolute left-6 top-2 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm opacity-75"></div>
          </div>
        </div>
      </div>
    );
  };

  const renderNightOwl = () => {
    if (isDaytime || theme !== 'enhanced') return null;

    return (
      <div 
        className="absolute top-[25%] left-[25%]"
        style={{ animation: 'float 5s ease-in-out infinite' }}
      >
        <div className="relative">
          {/* Owl body */}
          <div className="w-6 h-8 bg-amber-800 rounded-full"></div>
          {/* Owl wings */}
          <div className="absolute top-2 -left-1 w-3 h-4 bg-amber-700 rounded-l-full"></div>
          <div className="absolute top-2 -right-1 w-3 h-4 bg-amber-700 rounded-r-full"></div>
          {/* Owl face */}
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-600 rounded-full">
            {/* Big eyes */}
            <div className="absolute top-1 left-0.5 w-1.5 h-1.5 bg-yellow-300 rounded-full">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-black rounded-full"></div>
            </div>
            <div className="absolute top-1 right-0.5 w-1.5 h-1.5 bg-yellow-300 rounded-full">
              <div className="absolute top-0.5 right-0.5 w-0.5 h-0.5 bg-black rounded-full"></div>
            </div>
            {/* Beak */}
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden" style={{ opacity }}>
      {/* Sky gradient background */}
      <div 
        className="absolute inset-0 transition-all duration-2000 ease-in-out"
        style={{
          background: `linear-gradient(180deg, 
            ${skyColors.top} 0%, 
            ${skyColors.middle} 50%, 
            ${skyColors.bottom} 100%
          )`
        }}
      />
      
      {/* Stars */}
      {renderStars()}
      
      {/* Sun */}
      {renderSun()}
      
      {/* Moon */}
      {renderMoon()}
      
      {/* Clouds */}
      {renderClouds()}
      
      {/* Ground Elements */}
      {renderGround()}
      
      {/* Pastoral Tree */}
      {renderPastoralTree()}
      
      {/* Night Owl */}
      {renderNightOwl()}
      
      {/* Enhanced overlay for content readability */}
      <div 
        className="absolute inset-0 transition-all duration-2000 ease-in-out z-20"
        style={{
          background: theme === 'pastoral' 
            ? 'rgba(255, 255, 255, 0.05)'
            : (isDaytime 
              ? 'rgba(255, 255, 255, 0.03)' 
              : 'rgba(0, 0, 0, 0.25)')
        }}
      />
    </div>
  );
}
