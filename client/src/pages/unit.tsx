import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle, LogIn, User, Video, BookOpen, GraduationCap, X, Target, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth-modal";
import { Button } from "@/components/ui/button";
import { Module, UserProgress } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
import leatherTexture from '@assets/image_1754388545134.png';
import { getModuleContentData } from "../lib/module-content-data";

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
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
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
             minHeight: 'clamp(80px, 20vw, 160px)',
             paddingTop: '0px',
             paddingBottom: '0px'
           }}>
        <div className="flex items-center justify-between px-2 md:px-6 h-full">
          {/* Back Button */}
          <div className="flex-shrink-0">
            <Link href="/dashboard">
              <button className="px-2 md:px-4 py-1 md:py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-1 md:gap-2"
                    style={{ 
                      backgroundColor: 'rgba(255, 243, 210, 0.9)',
                      border: '2px solid #8B4513',
                      color: '#5D2E0F',
                      fontFamily: 'Playfair Display, serif',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)',
                      fontSize: 'clamp(0.75rem, 2vw, 1rem)'
                    }}>
                <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            </Link>
          </div>
          
          {/* Center Unit Plate Image */}
          <div className="flex items-center flex-1 justify-center mx-2">
            <img 
              src={plateImage} 
              alt={`${unit.name} - ${unit.description}`} 
              className="w-auto object-contain"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(139, 69, 19, 0.6)) brightness(1.05)',
                height: 'clamp(60px, 15vw, 128px)',
                maxWidth: 'min(480px, 60vw)'
              }}
            />
          </div>
          
          {/* Progress Info and User Controls */}
          {isAuthenticated ? (
            <div className="flex flex-col gap-1 md:gap-2 text-right flex-shrink-0">
              {/* Top line: Progress and Logout buttons */}
              <div className="flex items-center gap-1 md:gap-3 justify-end">
                <div 
                  className="px-1 md:px-3 py-1 rounded-lg"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.9)',
                    border: '2px solid #8B4513',
                    color: '#5D2E0F',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 600,
                    boxShadow: '0 2px 4px rgba(139, 69, 19, 0.3)',
                    display: 'inline-block',
                    textAlign: 'center',
                    fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)'
                  }}
                >
                  <span className="hidden sm:inline">Progress: </span>{completedCount}/8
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
                  className="px-1 md:px-3 py-1 rounded-lg transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.9)',
                    border: '2px solid #8B4513',
                    color: '#5D2E0F',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 600,
                    boxShadow: '0 2px 4px rgba(139, 69, 19, 0.3)',
                    fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)'
                  }}
                >
                  <span className="hidden sm:inline">Logout</span>
                  <span className="sm:hidden">×</span>
                </button>
              </div>
              
              {/* Bottom line: User's name stretched */}
              <div className="flex items-center">
                <div className="flex items-center gap-1 md:gap-2 px-1 md:px-3 py-1 rounded-full" style={{ 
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
          height: 'calc(100vh - clamp(180px, 25vw, 240px))',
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

          const moduleContent = getModuleContentData(module.id);
          const educator = moduleContent?.educator;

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
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110`}
                         style={{
                           backgroundColor: isCompleted ? '#2ECC40' : '#8B4513',
                           border: '3px solid #5D2E0F'
                         }}
                         onMouseEnter={() => setHoveredModule(module.id)}
                         onMouseLeave={() => setHoveredModule(null)}>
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

                {/* Educator Spotlight Hover Overlay */}
                {(educator || moduleContent) && hoveredModule === module.id && (
                  <div className="absolute inset-0 z-10 rounded-lg overflow-hidden"
                       style={{
                         backgroundColor: 'rgba(255, 248, 230, 0.98)',
                         border: '3px solid #8B4513',
                         boxShadow: '0 20px 40px rgba(139, 69, 19, 0.8)',
                         backdropFilter: 'blur(10px)'
                       }}>
                    <div className="h-full overflow-y-auto p-6" style={{ scrollbarWidth: 'none' }}>
                      {/* Close Button */}
                      <div className="flex justify-between items-start mb-4">
                        <h2 style={{
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '1.75rem',
                          fontWeight: 700,
                          color: '#5D2E0F'
                        }}>Module {modulePrefix}.{index + 1}: {module.title}</h2>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setHoveredModule(null);
                          }}
                          className="p-2 rounded-full transition-all hover:scale-110"
                          style={{
                            backgroundColor: '#8B4513',
                            color: '#FFF8E6'
                          }}>
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      {/* Module Description and Objectives */}
                      <div className="mb-4 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="h-5 w-5" style={{ color: '#8B4513' }} />
                          <h4 style={{
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            color: '#8B4513'
                          }}>Module Overview</h4>
                        </div>
                        <p style={{
                          color: '#5D2E0F',
                          fontSize: '1rem',
                          lineHeight: '1.6',
                          marginBottom: '1rem'
                        }}>{module.description}</p>
                        
                        {moduleContent?.learningPoints && (
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Target className="h-5 w-5" style={{ color: '#8B4513' }} />
                              <h5 style={{
                                fontSize: '1.125rem',
                                fontWeight: 'bold',
                                color: '#8B4513'
                              }}>Learning Objectives</h5>
                            </div>
                            <ul style={{
                              color: '#5D2E0F',
                              fontSize: '0.95rem',
                              lineHeight: '1.6',
                              paddingLeft: '1.5rem'
                            }}>
                              {moduleContent.learningPoints.map((point: string, idx: number) => (
                                <li key={idx} style={{ marginBottom: '0.25rem' }}>• {point}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Educator Header */}
                      {educator && (
                        <>
                          <div className="flex items-center gap-2 mb-4">
                            <User className="h-6 w-6" style={{ color: '#8B4513' }} />
                            <h3 style={{
                              fontFamily: 'Playfair Display, serif',
                              fontSize: '1.5rem',
                              fontWeight: 700,
                              color: '#5D2E0F'
                            }}>Educator Spotlight</h3>
                          </div>

                          {/* Educator Info with Image */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <h4 style={{
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                color: '#8B4513',
                                marginBottom: '0.5rem'
                              }}>{educator.name}</h4>
                              <p style={{
                                color: '#5D2E0F',
                                fontSize: '1.1rem',
                                marginBottom: '0.25rem'
                              }}>{educator.title}</p>
                              <p style={{
                                color: '#5D2E0F',
                                fontSize: '1.1rem',
                                marginBottom: '1rem'
                              }}>{educator.school}</p>

                              {/* Video Link */}
                              <a 
                                href={educator.videoUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded transition-all hover:scale-105"
                                style={{
                                  backgroundColor: '#8B4513',
                                  color: '#FFF8E6',
                                  fontSize: '1rem',
                                  fontWeight: 600
                                }}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Video className="h-5 w-5" />
                                Watch Video
                              </a>
                            </div>

                            {/* Image */}
                            {educator.imageUrl && (
                              <div className="rounded-lg overflow-hidden">
                                <img 
                                  src={educator.imageUrl} 
                                  alt={educator.name}
                                  className="w-full object-contain"
                                  style={{ 
                                    maxHeight: '250px',
                                    backgroundColor: '#FFF8E6',
                                    border: '2px solid #8B4513' 
                                  }}
                                />
                                {educator.imageCitation && (
                                  <div style={{
                                    padding: '0.5rem',
                                    backgroundColor: 'rgba(139, 69, 19, 0.1)',
                                    fontSize: '0.8rem',
                                    color: '#8B4513',
                                    fontStyle: 'italic'
                                  }}>
                                    Source: {educator.imageCitation}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Biography */}
                          <div className="mb-4">
                            <h5 className="flex items-center gap-2 mb-2" style={{
                              fontSize: '1.25rem',
                              fontWeight: 'bold',
                              color: '#8B4513'
                            }}>
                              <BookOpen className="h-5 w-5" />
                              Biography
                            </h5>
                            <p style={{
                              color: '#5D2E0F',
                              fontSize: '1rem',
                              lineHeight: '1.6',
                              maxHeight: '150px',
                              overflow: 'auto',
                              paddingRight: '0.5rem'
                            }}>{educator.bio}</p>
                          </div>

                          {/* Relevance */}
                          {educator.relevance && (
                            <div>
                              <h5 className="flex items-center gap-2 mb-2" style={{
                                fontSize: '1.25rem',
                                fontWeight: 'bold',
                                color: '#8B4513'
                              }}>
                                <GraduationCap className="h-5 w-5" />
                                Why {educator.name.split(' ')[1]} for This Module
                              </h5>
                              <p style={{
                                color: '#5D2E0F',
                                fontSize: '1rem',
                                lineHeight: '1.6',
                                maxHeight: '120px',
                                overflow: 'auto',
                                paddingRight: '0.5rem'
                              }}>{educator.relevance}</p>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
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
