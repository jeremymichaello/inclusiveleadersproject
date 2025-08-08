import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle, LogIn, User, Video, BookOpen, GraduationCap, X, Target, FileText, ClipboardList, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth-modal";
import { Button } from "@/components/ui/button";
import { Module, UserProgress } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
import leatherTexture from '@assets/image_1754388545134.png';
import drHardinBartleyImage from '@assets/download_1754606715402.jpg';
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
                  {/* Educator Spotlight Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110`}
                         style={{
                           backgroundColor: '#8B4513',
                           border: '3px solid #5D2E0F'
                         }}>
                      <User className="h-8 w-8" style={{ color: '#FFF8E6' }} />
                    </div>
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: '#5D2E0F'
                    }}>
                      Educator Spotlight
                    </span>
                  </div>
                  
                  {/* Educator Spotlight Content with Vertical Scrollbar */}
                  <div className="flex-1 overflow-y-auto custom-vertical-scrollbar" 
                       style={{ 
                         maxHeight: 'calc(100vh - 280px)',
                         paddingRight: '10px',
                         marginRight: '5px'
                       }}>
                    {educator ? (
                      <>
                        {/* Educator Name and Title */}
                        <h2 style={{ 
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '1.75rem',
                          fontWeight: 700,
                          color: '#5D2E0F',
                          marginBottom: '0.25rem',
                          textAlign: 'center'
                        }}>{educator.name}</h2>
                        
                        <p style={{ 
                          fontFamily: 'serif',
                          fontSize: '1rem',
                          color: '#8B4513',
                          fontStyle: 'italic',
                          marginBottom: '0.5rem',
                          textAlign: 'center',
                          lineHeight: '1.4'
                        }}>{educator.title}</p>
                        
                        <p style={{ 
                          fontFamily: 'serif',
                          fontSize: '0.9rem',
                          color: '#8B4513',
                          marginBottom: '1rem',
                          textAlign: 'center',
                          lineHeight: '1.4'
                        }}>{educator.school}</p>

                        {/* Educator Image if available */}
                        {educator.imageUrl && (
                          <div className="mb-3 rounded-lg overflow-hidden" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                            <img 
                              src={educator.imageUrl}
                              alt={educator.name}
                              className="w-full h-auto object-cover"
                              style={{ maxHeight: '200px' }}
                            />
                            {educator.imageCitation && (
                              <p style={{
                                padding: '0.5rem',
                                fontSize: '0.7rem',
                                color: '#8B7355',
                                fontStyle: 'italic',
                                textAlign: 'right'
                              }}>
                                Source: {educator.imageCitation}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Biography */}
                        <div className="mb-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.03)' }}>
                          <h4 className="flex items-center gap-2 mb-2" style={{
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            color: '#8B4513'
                          }}>
                            <GraduationCap className="h-4 w-4" />
                            Biography
                          </h4>
                          <p style={{
                            color: '#5D2E0F',
                            fontSize: '0.85rem',
                            lineHeight: '1.5'
                          }}>
                            {educator.bio}
                          </p>
                        </div>

                        {/* Relevance to Module */}
                        {educator.relevance && (
                          <div className="mb-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                            <h4 className="flex items-center gap-2 mb-2" style={{
                              fontSize: '1rem',
                              fontWeight: 'bold',
                              color: '#8B4513'
                            }}>
                              <Award className="h-4 w-4" />
                              Relevance to Module {modulePrefix}.{index + 1}
                            </h4>
                            <p style={{
                              color: '#5D2E0F',
                              fontSize: '0.85rem',
                              lineHeight: '1.5'
                            }}>
                              {educator.relevance}
                            </p>
                          </div>
                        )}

                        {/* Module Information */}
                        <div className="mb-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.03)' }}>
                          <h4 className="flex items-center gap-2 mb-2" style={{
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            color: '#8B4513'
                          }}>
                            <Target className="h-4 w-4" />
                            Module: {module.title}
                          </h4>
                          <p style={{
                            color: '#5D2E0F',
                            fontSize: '0.85rem',
                            lineHeight: '1.5',
                            marginBottom: '0.5rem'
                          }}>
                            {module.description}
                          </p>
                          {moduleContent?.learningPoints && (
                            <>
                              <p style={{
                                color: '#8B4513',
                                fontSize: '0.85rem',
                                fontWeight: 'bold',
                                marginTop: '0.5rem',
                                marginBottom: '0.25rem'
                              }}>
                                Learning Objectives:
                              </p>
                              <ul style={{
                                color: '#5D2E0F',
                                fontSize: '0.8rem',
                                lineHeight: '1.4',
                                paddingLeft: '1.25rem'
                              }}>
                                {moduleContent.learningPoints.map((point: string, idx: number) => (
                                  <li key={idx} style={{ marginBottom: '0.15rem' }}>• {point}</li>
                                ))}
                              </ul>
                            </>
                          )}
                        </div>

                        {/* Video Link if available */}
                        {educator.videoUrl && (
                          <div className="mb-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                            <h4 className="flex items-center gap-2 mb-2" style={{
                              fontSize: '1rem',
                              fontWeight: 'bold',
                              color: '#8B4513'
                            }}>
                              <PlayCircle className="h-4 w-4" />
                              Featured Video
                            </h4>
                            <a 
                              href={educator.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-4 py-2 rounded-lg transition-all hover:scale-105"
                              style={{
                                backgroundColor: '#8B4513',
                                color: '#FFF8E6',
                                fontFamily: 'serif',
                                fontSize: '0.85rem',
                                textDecoration: 'none'
                              }}
                            >
                              Watch Video Presentation
                            </a>
                          </div>
                        )}
                      </>
                    ) : (
                      /* Fallback if no educator data */
                      <div className="text-center py-8">
                        <h2 style={{ 
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '1.75rem',
                          fontWeight: 700,
                          color: '#5D2E0F',
                          marginBottom: '0.75rem'
                        }}>{module.title}</h2>
                        
                        <p style={{ 
                          fontFamily: 'serif',
                          fontSize: '1rem',
                          color: '#8B4513',
                          fontStyle: 'italic',
                          lineHeight: '1.6'
                        }}>{module.description}</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Module Action Button */}
                  <div className="flex justify-center mt-4">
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
