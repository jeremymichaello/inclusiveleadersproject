import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth-modal";
import { Button } from "@/components/ui/button";
import { Module, UserProgress } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
import leatherTexture from '@assets/image_1754388545134.png';

// Import plate images from dashboard
import northPlate from "@assets/image_1754395008335.png";
import eastPlate from "@assets/image_1754395017749.png";
import southPlate from "@assets/image_1754395023243.png";
import westPlate from "@assets/image_1754395035321.png";


interface UnitProps {
  unitId?: string;
}

export default function Unit({ unitId: propUnitId }: UnitProps = {}) {
  const { unitId: paramUnitId } = useParams();
  const unitId = propUnitId || paramUnitId;
  const { toast } = useToast();
  const { user, isLoading: authLoading } = useAuth();
  const isAuthenticated = !!user;
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  const { data: modules = [] } = useQuery<Module[]>({
    queryKey: ["/api/units", unitId, "modules"],
    retry: false,
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress/user", unitId],
    retry: false,
    enabled: isAuthenticated,
  });

  const getUnitInfo = (id: string) => {
    const unitData = {
      north: { name: "NORTH", description: "Sense", color: "#f39c12", textColor: "text-orange-400" },
      east: { name: "EAST", description: "Track", color: "#10b981", textColor: "text-green-400" },
      south: { name: "SOUTH", description: "Align", color: "#f97316", textColor: "text-orange-400" },
      west: { name: "WEST", description: "Repair, Restore, Rejoice", color: "#8b5cf6", textColor: "text-purple-400" },
    };
    return unitData[id as keyof typeof unitData] || unitData.north;
  };

  const unit = getUnitInfo(unitId || "");
  const progressMap = new Map(userProgress?.map(p => [p.moduleId, p]) || []);
  const completedCount = userProgress?.filter(p => p.completed).length || 0;
  
  // Get the appropriate plate image based on unit
  const getPlateImage = () => {
    switch(unitId) {
      case 'north': return northPlate;
      case 'east': return eastPlate;
      case 'south': return southPlate;
      case 'west': return westPlate;
      default: return northPlate;
    }
  };
  const plateImage = getPlateImage();
  
  // Get module number prefix based on unit
  const getModulePrefix = () => {
    switch(unitId) {
      case 'north': return '1';
      case 'east': return '2';
      case 'south': return '3';
      case 'west': return '4';
      default: return '1';
    }
  };
  const modulePrefix = getModulePrefix();
  
  // Handle horizontal scroll for module navigation
  const handleScroll = (index: number) => {
    setCurrentModuleIndex(index);
    if (containerRef.current) {
      const moduleWidth = window.innerWidth;
      containerRef.current.scrollTo({
        left: moduleWidth * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative h-screen overflow-hidden flex flex-col"
         style={{
           backgroundImage: `url(${parchmentBackground})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Top Banner */}
      <div className="relative z-20 w-full flex-shrink-0"
           style={{ 
             background: `url(${leatherTexture}) center center / cover no-repeat`,
             borderBottom: '3px solid #8B4513',
             boxShadow: '0 4px 12px rgba(139, 69, 19, 0.4)',
             minHeight: '160px',
             paddingTop: '0px',
             paddingBottom: '0px'
           }}>
        {/* Decorative Filigree Line */}
        <div 
          className="absolute left-0 right-0 bottom-0 z-30"
          style={{
            height: '60px',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 60'%3E%3Cdefs%3E%3ClinearGradient id='goldGrad' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23F4E4BC'/%3E%3Cstop offset='50%25' style='stop-color:%23D4AF37'/%3E%3Cstop offset='100%25' style='stop-color:%238B6914'/%3E%3C/linearGradient%3E%3C/defs%3E%3C!-- Center medallion with ILP --%3E%3Ccircle cx='960' cy='30' r='22' fill='url(%23goldGrad)' stroke='%238B6914' stroke-width='2'/%3E%3Ctext x='960' y='37' text-anchor='middle' font-family='serif' font-size='18' font-weight='bold' fill='%235D2E0F'%3EILP%3C/text%3E%3C!-- Left ornamental flourishes --%3E%3Cpath d='M 50 30 Q 200 15, 350 30 T 650 30 Q 750 25, 850 30 Q 900 28, 910 30' stroke='url(%23goldGrad)' stroke-width='3' fill='none'/%3E%3Cpath d='M 150 30 Q 180 20, 210 30 T 270 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 400 30 Q 430 20, 460 30 T 520 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 600 30 Q 630 20, 660 30 T 720 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C!-- Right ornamental flourishes --%3E%3Cpath d='M 1010 30 Q 1020 28, 1070 30 Q 1170 25, 1270 30 T 1570 30 Q 1720 15, 1870 30' stroke='url(%23goldGrad)' stroke-width='3' fill='none'/%3E%3Cpath d='M 1200 30 Q 1230 20, 1260 30 T 1320 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 1400 30 Q 1430 20, 1460 30 T 1520 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 1650 30 Q 1680 20, 1710 30 T 1770 30' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C!-- Decorative swirls --%3E%3Ccircle cx='250' cy='25' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='550' cy='25' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='1370' cy='25' r='3' fill='url(%23goldGrad)'/%3E%3Ccircle cx='1670' cy='25' r='3' fill='url(%23goldGrad)'/%3E%3C!-- Chain pattern below --%3E%3Cpath d='M 100 45 Q 110 50, 120 45 T 140 45 Q 150 50, 160 45 T 180 45 Q 190 50, 200 45 T 220 45 Q 230 50, 240 45 T 260 45 Q 270 50, 280 45 T 300 45 Q 310 50, 320 45 T 340 45 Q 350 50, 360 45 T 380 45 Q 390 50, 400 45 T 420 45 Q 430 50, 440 45 T 460 45 Q 470 50, 480 45 T 500 45 Q 510 50, 520 45 T 540 45 Q 550 50, 560 45 T 580 45 Q 590 50, 600 45 T 620 45 Q 630 50, 640 45 T 660 45 Q 670 50, 680 45 T 700 45 Q 710 50, 720 45 T 740 45 Q 750 50, 760 45 T 780 45 Q 790 50, 800 45 T 820 45 Q 830 50, 840 45 T 860 45 Q 870 50, 880 45 T 900 45' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3Cpath d='M 1020 45 Q 1030 50, 1040 45 T 1060 45 Q 1070 50, 1080 45 T 1100 45 Q 1110 50, 1120 45 T 1140 45 Q 1150 50, 1160 45 T 1180 45 Q 1190 50, 1200 45 T 1220 45 Q 1230 50, 1240 45 T 1260 45 Q 1270 50, 1280 45 T 1300 45 Q 1310 50, 1320 45 T 1340 45 Q 1350 50, 1360 45 T 1380 45 Q 1390 50, 1400 45 T 1420 45 Q 1430 50, 1440 45 T 1460 45 Q 1470 50, 1480 45 T 1500 45 Q 1510 50, 1520 45 T 1540 45 Q 1550 50, 1560 45 T 1580 45 Q 1590 50, 1600 45 T 1620 45 Q 1630 50, 1640 45 T 1660 45 Q 1670 50, 1680 45 T 1700 45 Q 1710 50, 1720 45 T 1740 45 Q 1750 50, 1760 45 T 1780 45 Q 1790 50, 1800 45 T 1820 45' stroke='url(%23goldGrad)' stroke-width='2' fill='none'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center bottom',
            backgroundSize: 'cover',
            filter: 'drop-shadow(0 2px 4px rgba(139, 69, 19, 0.4)) brightness(1.3)',
            pointerEvents: 'none'
          }}
        />
        <div className="flex items-center justify-between px-6 h-full">
          {/* Back Button */}
          <div style={{ marginLeft: '1.8in' }}>
            <Link href="/dashboard">
              <button className="px-4 py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                    style={{ 
                      backgroundColor: 'rgba(255, 243, 210, 0.9)',
                      border: '2px solid #8B4513',
                      color: '#5D2E0F',
                      fontFamily: 'Playfair Display, serif',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                    }}>
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </Link>
          </div>
          
          {/* Center Unit Plate Image */}
          <div className="flex items-center">
            <img 
              src={plateImage} 
              alt={`${unit.name} - ${unit.description}`} 
              className="h-32 w-auto object-contain"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(139, 69, 19, 0.6)) brightness(1.05)',
                maxWidth: '480px'
              }}
            />
          </div>
          
          {/* Progress Info and User Controls */}
          {isAuthenticated ? (
            <div className="flex flex-col gap-2 text-right" style={{ marginRight: '1.5in' }}>
              {/* Top line: Progress and Logout buttons */}
              <div className="flex items-center gap-3 justify-end">
                <div 
                  className="px-3 py-1 rounded-lg text-xs"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.9)',
                    border: '2px solid #8B4513',
                    color: '#5D2E0F',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 600,
                    boxShadow: '0 2px 4px rgba(139, 69, 19, 0.3)',
                    display: 'inline-block',
                    textAlign: 'center'
                  }}
                >
                  Progress: {completedCount}/8
                </div>
                <button
                  onClick={() => {
                    // Clear local storage first
                    localStorage.removeItem('lastLoginEventTime');
                    localStorage.removeItem('userLoginEvent');
                    
                    // Clear all query cache to force re-fetch
                    if ((window as any).queryClient) {
                      (window as any).queryClient.clear();
                    }
                    
                    // Logout in background without waiting for response
                    fetch('/api/logout', { 
                      method: 'GET', 
                      credentials: 'include' 
                    }).catch(() => {
                      // Ignore any errors - we're redirecting anyway
                    });
                    
                    // Immediately redirect to landing page
                    window.location.replace('/');
                  }}
                  className="px-3 py-1 rounded-lg text-xs transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.9)',
                    border: '2px solid #8B4513',
                    color: '#5D2E0F',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 600,
                    boxShadow: '0 2px 4px rgba(139, 69, 19, 0.3)'
                  }}
                >
                  Logout
                </button>
              </div>
              
              {/* Bottom line: User's name stretched */}
              <div className="flex items-center">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ 
                  backgroundColor: 'rgba(255, 248, 230, 0.9)', 
                  border: '1px solid #8B4513',
                  width: '100%'
                }}>
                  <div className="w-5 h-5 bg-amber-700 rounded-full flex items-center justify-center">
                    {(user as any)?.profileImageUrl ? (
                      <img
                        src={(user as any).profileImageUrl}
                        alt={`${(user as any).firstName} ${(user as any).lastName}`}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-bold text-white">
                        {(user as any)?.firstName?.[0]}{(user as any)?.lastName?.[0]}
                      </span>
                    )}
                  </div>
                  <span style={{ 
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '0.75rem',
                    color: '#5D2E0F',
                    fontWeight: 600,
                    flex: 1
                  }}>
                    {(user as any)?.firstName} {(user as any)?.lastName}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-4 py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
              style={{
                backgroundColor: '#8B4513',
                color: '#FFF8E6',
                fontFamily: 'Playfair Display, serif',
                fontWeight: 600,
                border: '2px solid #5D2E0F',
                boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
              }}
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </button>
          )}
        </div>
      </div>
      {/* Horizontal Module Pages Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - 240px)',
          scrollBehavior: 'smooth',
          perspective: '2000px',
          perspectiveOrigin: 'center center'
        }}
        onScroll={(e) => {
          const scrollLeft = e.currentTarget.scrollLeft;
          const moduleWidth = e.currentTarget.offsetWidth;
          const newIndex = Math.round(scrollLeft / moduleWidth);
          setCurrentModuleIndex(newIndex);
        }}
      >
        {modules.map((module, index) => {
          const progress = progressMap.get(module.id);
          const isCompleted = progress?.completed || false;
          const isLocked = false; // Public access - no modules are locked  
          const isActive = index === currentModuleIndex;

          return (
            <div
              key={module.id}
              data-module-index={index}
              className="min-w-full snap-center flex items-center justify-center p-8"
              style={{
                perspective: '1000px'
              }}
            >
              <div
                className={`relative transition-all transform-gpu`}
                style={{
                  width: '90%',
                  maxWidth: '700px',
                  height: '65vh',
                  transformStyle: 'preserve-3d',
                  transform: isActive 
                    ? 'rotateY(0deg) scale(1) translateZ(0)' 
                    : index < currentModuleIndex 
                      ? 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)' 
                      : 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)',
                  opacity: isActive ? 1 : 0.5,
                  transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
                }}
              >
                {/* Module Card */}
                <div
                  className="absolute inset-0 rounded-lg p-8 flex flex-col"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.95)',
                    border: '3px solid #8B4513',
                    boxShadow: isActive ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                    backfaceVisibility: 'hidden',
                    background: 'linear-gradient(135deg, rgba(255, 248, 230, 0.98) 0%, rgba(255, 243, 210, 0.95) 100%)',
                    borderImage: 'linear-gradient(135deg, #8B4513, #5D2E0F) 1'
                  }}
                >
                  {/* Module Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center`}
                         style={{
                           backgroundColor: isCompleted ? '#2ECC40' : '#8B4513',
                           border: '3px solid #5D2E0F'
                         }}>
                      {isCompleted ? (
                        <CheckCircle className="h-8 w-8" style={{ color: '#FFF8E6' }} />
                      ) : (
                        <PlayCircle className="h-8 w-8" style={{ color: '#FFF8E6' }} />
                      )}
                    </div>
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: '#5D2E0F'
                    }}>
                      Module {modulePrefix}.{index + 1}
                    </span>
                  </div>
                  
                  {/* Module Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    <h2 style={{ 
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: '#5D2E0F',
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>{module.title}</h2>
                    
                    <p style={{ 
                      fontFamily: 'serif',
                      fontSize: '1.125rem',
                      color: '#8B4513',
                      fontStyle: 'italic',
                      marginBottom: '2rem',
                      textAlign: 'center',
                      lineHeight: '1.8'
                    }}>{module.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between" style={{ fontSize: '1rem', color: '#8B4513' }}>
                        <span style={{ fontWeight: 600 }}>Duration:</span>
                        <span>{module.estimatedDuration || 60} minutes</span>
                      </div>
                      {progress?.timeSpent && (
                        <div className="flex justify-between" style={{ fontSize: '1rem', color: '#8B4513' }}>
                          <span style={{ fontWeight: 600 }}>Time spent:</span>
                          <span>{progress.timeSpent} minutes</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Module Action Button */}
                  <div className="flex justify-center mt-6">
                    <button 
                      onClick={() => {
                        if (!isAuthenticated) {
                          setShowAuthModal(true);
                        } else {
                          setLocation(`/module/${module.id}`);
                        }
                      }}
                      className="px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: isCompleted ? '#2ECC40' : '#8B4513',
                        color: '#FFF8E6',
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.25rem',
                                border: '3px solid #5D2E0F',
                                boxShadow: '0 4px 8px rgba(93, 46, 15, 0.4)'
                              }}>
                        {isCompleted ? 'Review Module' : progress ? 'Continue Learning' : 'Start Module'}
                      </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Horizontal Victorian Scroller - THE ONLY SCROLLER TYPE ALLOWED */}
      <HorizontalVictorianScrollbar
        totalModules={modules.length}
        currentModule={currentModuleIndex}
        onModuleChange={(index) => {
          setCurrentModuleIndex(index);
          const moduleElement = document.querySelector(`[data-module-index="${index}"]`);
          if (moduleElement) {
            moduleElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }}
        modulePrefix={getModulePrefix()}
      />
      {/* Authentication Modal */}
      <AuthModal 
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        title="Sign in to Start Module"
        description="Please sign in with your Google or Microsoft account to save your progress and access the learning modules."
      />
    </div>
  );
}
