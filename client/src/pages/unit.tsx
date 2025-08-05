import { useEffect, useState, useRef } from "react";
// Authentication removed - public access enabled
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle } from "lucide-react";
// Auth utilities removed - no longer needed
import { useToast } from "@/hooks/use-toast";
import { Module, UserProgress } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';


export default function Unit() {
  const { unitId } = useParams();
  // Public access enabled - no authentication required
  const { toast } = useToast();
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: modules = [] } = useQuery<Module[]>({
    queryKey: ["/api/units", unitId, "modules"],
    retry: false,
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress/user", unitId],
    retry: false,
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
  const progressMap = new Map(userProgress.map(p => [p.moduleId, p]));
  const completedCount = userProgress.filter(p => p.completed).length;
  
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
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/">
            <button className="flex items-center gap-2 text-amber-900 hover:text-amber-700 transition-colors mb-8"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}>
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
          </Link>

          <div className="p-8 text-center mb-8 rounded-lg"
               style={{ 
                 backgroundColor: 'rgba(255, 248, 230, 0.7)',
                 border: '2px solid #8B4513',
                 boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
               }}>
            <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center`} 
                 style={{ 
                   background: `linear-gradient(to br, ${unit.color}, ${unit.color}88)`,
                   border: '3px solid #8B4513'
                 }}>
              <div className="text-3xl font-bold"
                   style={{ 
                     fontFamily: 'Playfair Display, serif',
                     color: '#FFF8E6',
                     textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                   }}>{unit.name[0]}</div>
            </div>
            <h1 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '3rem',
              fontWeight: 700,
              color: '#5D2E0F',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
              letterSpacing: '0.05em'
            }}>{unit.name}</h1>
            <p style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.5rem',
              fontStyle: 'italic',
              color: '#8B4513',
              marginBottom: '1rem'
            }}>{unit.description}</p>
            
            <div className="flex justify-center gap-8 text-sm">
              <div>
                <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Progress: </span>
                <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>{completedCount}/8 modules</span>
              </div>
              <div>
                <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Estimated: </span>
                <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>8 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Module Pages Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - 250px)',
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
                    <Link href={`/module/${module.id}`}>
                      <button className="px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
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
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      
      {/* Horizontal Victorian Scrollbar */}
      <HorizontalVictorianScrollbar 
        totalModules={modules.length} 
        currentModule={currentModuleIndex}
        onModuleChange={handleScroll}
        modulePrefix={modulePrefix}
      />
    </div>
  );
}
