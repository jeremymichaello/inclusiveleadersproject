import { useEffect, useState } from "react";

interface TimeBasedBackground {
  isDaytime: boolean;
  timeProgress: number; // 0-1 where 0 is midnight, 0.5 is noon
  sunPosition: { x: number; y: number };
  moonPosition: { x: number; y: number };
}

export default function EnhancedDynamicBackground() {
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
      sunY = 15 + Math.sin(dayProgress * Math.PI) * -8; // Arc shape, highest at noon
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
      moonY = 12 + Math.sin(nightProgress * Math.PI) * -6; // Arc shape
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
        top: "rgba(255, 182, 193, 0.9)",      // Light pink
        middle: "rgba(255, 218, 185, 0.8)",   // Peach puff  
        bottom: "rgba(255, 239, 213, 0.7)"    // Papaya whip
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
      return {
        top: "rgba(75, 0, 130, 0.85)",        // Indigo
        middle: "rgba(255, 140, 0, 0.8)",     // Dark orange
        bottom: "rgba(255, 165, 0, 0.75)"     // Orange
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

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Enhanced Sky gradient background */}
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
      
      {/* Magical Twinkling Stars (visible during night) */}
      {!isDaytime && (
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
      )}
      
      {/* Comical Happy Sun with Face */}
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
        >
          {/* Sun face */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Eyes */}
            <div className="absolute top-6 left-6 w-2 h-2 bg-orange-800 rounded-full"></div>
            <div className="absolute top-6 right-6 w-2 h-2 bg-orange-800 rounded-full"></div>
            {/* Eye shine */}
            <div className="absolute top-6 left-6.5 w-0.5 h-0.5 bg-white rounded-full"></div>
            <div className="absolute top-6 right-6.5 w-0.5 h-0.5 bg-white rounded-full"></div>
            {/* Nose */}
            <div className="absolute top-9 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-700 rounded-full"></div>
            {/* Happy smile */}
            <div 
              className="absolute top-12 left-1/2 transform -translate-x-1/2 w-8 h-4 border-2 border-orange-800 rounded-b-full"
              style={{ borderTop: 'none' }}
            ></div>
            {/* Rosy cheeks */}
            <div className="absolute top-10 left-4 w-3 h-2 bg-orange-400 rounded-full opacity-60"></div>
            <div className="absolute top-10 right-4 w-3 h-2 bg-orange-400 rounded-full opacity-60"></div>
          </div>
        </div>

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
      
      {/* Comical Sleepy Moon with Face */}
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
      
      {/* Whimsical Bouncing Clouds */}
      <div className={`absolute inset-0 z-5 transition-opacity duration-2000 ${
        isDaytime ? 'opacity-90' : 'opacity-30'
      }`}>
        {/* Happy cloud 1 */}
        <div 
          className="absolute top-[12%] left-[15%] transform -translate-x-1/2"
          style={{ animation: 'float 6s ease-in-out infinite' }}
        >
          <div className="relative">
            <div className="w-20 h-12 bg-white rounded-full opacity-95 shadow-lg" />
            <div className="absolute -top-4 -left-4 w-16 h-10 bg-white rounded-full opacity-85" />
            <div className="absolute -top-3 left-12 w-14 h-8 bg-white rounded-full opacity-80" />
            <div className="absolute top-2 left-16 w-10 h-6 bg-white rounded-full opacity-75" />
            
            {/* Cloud face */}
            <div className="absolute top-3 left-8 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-3 left-12 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-6 left-10 w-3 h-1.5 border border-gray-600 rounded-b-full" style={{ borderTop: 'none' }}></div>
          </div>
        </div>
        
        {/* Happy cloud 2 */}
        <div 
          className="absolute top-[20%] left-[60%] transform -translate-x-1/2"
          style={{ animation: 'float 8s ease-in-out infinite 1s' }}
        >
          <div className="relative">
            <div className="w-24 h-14 bg-white rounded-full opacity-90 shadow-lg" />
            <div className="absolute -top-5 -left-5 w-18 h-11 bg-white rounded-full opacity-80" />
            <div className="absolute -top-4 left-14 w-16 h-9 bg-white rounded-full opacity-75" />
            
            {/* Cloud face */}
            <div className="absolute top-4 left-9 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-4 left-14 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-7 left-11.5 w-3 h-1.5 border border-gray-600 rounded-b-full" style={{ borderTop: 'none' }}></div>
          </div>
        </div>
        
        {/* Happy cloud 3 */}
        <div 
          className="absolute top-[30%] left-[85%] transform -translate-x-1/2"
          style={{ animation: 'float 7s ease-in-out infinite 2s' }}
        >
          <div className="relative">
            <div className="w-16 h-10 bg-white rounded-full opacity-85 shadow-lg" />
            <div className="absolute -top-3 -left-3 w-12 h-8 bg-white rounded-full opacity-75" />
            <div className="absolute top-1 left-10 w-8 h-5 bg-white rounded-full opacity-70" />
            
            {/* Cloud face */}
            <div className="absolute top-3 left-6 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-3 left-10 w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="absolute top-5 left-8 w-2 h-1 border border-gray-600 rounded-b-full" style={{ borderTop: 'none' }}></div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Ground with Rolling Hills - reduced to 1/3 */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        {/* Distant cartoon hills */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background: `linear-gradient(180deg, 
              rgba(144, 238, 144, 0.4) 0%,    /* Light green hills */
              rgba(154, 205, 50, 0.5) 50%,    /* Yellow green */
              rgba(107, 142, 35, 0.6) 100%    /* Olive drab */
            )`,
            clipPath: 'polygon(0 85%, 15% 60%, 30% 75%, 50% 45%, 70% 70%, 85% 40%, 100% 65%, 100% 100%, 0% 100%)'
          }}
        />
        
        {/* Foreground meadow */}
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
        
        {/* Cartoon grass texture */}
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
        
        {/* Cartoon flowers scattered in the field */}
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
      </div>
      
      {/* Beautiful Clean Apple Tree */}
      <div className="absolute bottom-0 right-[15%] transform translate-x-1/2" style={{ zIndex: 10 }}>
        {/* Clean tree trunk */}
        <div className="relative">
          <div 
            className="w-10 h-36 mx-auto rounded-t-lg"
            style={{
              background: `linear-gradient(90deg, 
                #8B4513 0%, #A0522D 25%, #CD853F 50%, #A0522D 75%, #8B4513 100%
              )`
            }}
          />
          
          {/* Simple bark details */}
          <div className="absolute inset-0 w-10 h-36 mx-auto overflow-hidden rounded-t-lg">
            {/* Simple vertical lines */}
            <div className="absolute top-0 left-2 bottom-0 w-px bg-amber-900 opacity-30"></div>
            <div className="absolute top-0 right-2 bottom-0 w-px bg-amber-900 opacity-30"></div>
            <div className="absolute top-0 left-1/2 bottom-0 w-px bg-amber-800 opacity-20 transform -translate-x-1/2"></div>
            
            {/* Simple bark knots */}
            <div className="absolute top-8 left-1 w-2 h-1.5 bg-amber-800 rounded-full opacity-60"></div>
            <div className="absolute top-16 right-1 w-1.5 h-2 bg-amber-800 rounded-full opacity-50"></div>
            <div className="absolute top-24 left-2 w-2 h-1 bg-amber-800 rounded-full opacity-55"></div>
            
            {/* Friendly tree face */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
              {/* Eyes */}
              <div className="absolute top-0 left-1 w-1 h-1 bg-amber-900 rounded-full"></div>
              <div className="absolute top-0 right-1 w-1 h-1 bg-amber-900 rounded-full"></div>
              {/* Smile */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-1.5 border border-amber-900 rounded-b-full" 
                   style={{ borderTop: 'none' }}></div>
            </div>
          </div>
          
          {/* Clean layered foliage */}
          <div className="absolute -top-18 left-1/2 transform -translate-x-1/2">
            {/* Main foliage layer */}
            <div 
              className="w-28 h-20 rounded-full"
              style={{
                background: `radial-gradient(ellipse at 40% 30%, 
                  #90EE90 0%, #32CD32 40%, #228B22 80%, #1e5e1e 100%
                )`
              }}
            />
            
            {/* Secondary foliage clusters */}
            <div 
              className="absolute -top-4 -left-4 w-16 h-14 rounded-full"
              style={{
                background: `radial-gradient(ellipse at 60% 50%, 
                  #98FB98 0%, #90EE90 50%, #32CD32 100%
                )`
              }}
            />
            
            <div 
              className="absolute -top-2 -right-6 w-18 h-16 rounded-full"
              style={{
                background: `radial-gradient(ellipse at 30% 40%, 
                  #ADFF2F 0%, #90EE90 40%, #228B22 100%
                )`
              }}
            />
            
            <div 
              className="absolute top-6 -left-2 w-14 h-12 rounded-full"
              style={{
                background: `radial-gradient(ellipse at 70% 30%, 
                  #9ACD32 0%, #32CD32 60%, #228B22 100%
                )`
              }}
            />
            
            <div 
              className="absolute top-4 -right-3 w-16 h-14 rounded-full"
              style={{
                background: `radial-gradient(ellipse at 40% 60%, 
                  #90EE90 0%, #32CD32 50%, #1e7e1e 100%
                )`
              }}
            />
          </div>
          
          {/* Beautiful red apples */}
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            {/* Large apples */}
            <div className="absolute top-2 left-4 w-3 h-3 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 shadow-sm">
              <div className="absolute top-0.5 left-1 w-0.5 h-0.5 bg-red-200 rounded-full opacity-80"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-0.5 h-1 bg-green-600"></div>
            </div>
            
            <div className="absolute top-6 right-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-200 rounded-full opacity-80"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-0.5 h-1 bg-green-600"></div>
            </div>
            
            <div className="absolute top-10 left-2 w-2 h-2 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-200 rounded-full opacity-80"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-green-600"></div>
            </div>
            
            <div className="absolute top-4 left-8 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-200 rounded-full opacity-80"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-0.5 h-1 bg-green-600"></div>
            </div>
            
            <div className="absolute top-8 right-6 w-2 h-2 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-200 rounded-full opacity-80"></div>
              <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-green-600"></div>
            </div>
          </div>
          
          {/* Cute animals around the tree */}
          <div className="absolute bottom-44 left-1/2 transform -translate-x-1/2">
            {/* Bunny */}
            <div className="absolute -left-8 top-2" style={{ animation: 'float 3s ease-in-out infinite' }}>
              <div className="w-3 h-2 bg-gray-300 rounded-full"></div>
              <div className="absolute -top-1 left-0.5 w-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="absolute -top-1 right-0.5 w-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="absolute top-0.5 left-1 w-0.5 h-0.5 bg-black rounded-full"></div>
              <div className="absolute top-0.5 right-1 w-0.5 h-0.5 bg-black rounded-full"></div>
            </div>
            
            {/* Squirrel */}
            <div className="absolute -right-6 top-1" style={{ animation: 'float 4s ease-in-out infinite 1s' }}>
              <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              <div className="absolute -top-0.5 left-0.5 w-1 h-1 bg-amber-600 rounded-full"></div>
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-black rounded-full"></div>
              <div className="absolute -right-1 top-0 w-2 h-1 bg-amber-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Night owl (only visible at night) */}
      {!isDaytime && (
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
      )}
      
      {/* Enhanced overlay for content readability */}
      <div 
        className="absolute inset-0 transition-all duration-2000 ease-in-out z-20"
        style={{
          background: isDaytime 
            ? 'rgba(255, 255, 255, 0.03)' 
            : 'rgba(0, 0, 0, 0.25)'
        }}
      />
    </div>
  );
}