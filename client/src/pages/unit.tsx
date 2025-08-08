import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle, LogIn, User, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth-modal";
import { Button } from "@/components/ui/button";
import { Module, UserProgress } from '@shared/schema';
import { getModuleContentData } from "@/lib/module-content-data";
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
import leatherTexture from '@assets/image_1754388545134.png';
import EducatorSpotlightModal from '@/components/educator-spotlight-modal';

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
  const [showEducatorSpotlight, setShowEducatorSpotlight] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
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
                  <div className="flex items-center justify-center mb-6">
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
                  <div className="flex-1 flex flex-col overflow-y-auto custom-vertical-scrollbar" style={{ maxHeight: 'calc(65vh - 180px)' }}>
                    <h2 style={{ 
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: '#5D2E0F',
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>{module.title}</h2>
                    
                    {/* Module Purpose */}
                    <div className="mb-3">
                      <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Purpose</h4>
                      <p style={{ fontFamily: 'serif', fontSize: '0.95rem', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic' }}>
                        {(() => {
                          const content = getModuleContentData(module.id);
                          const narrativeIntro = content?.narrativeContent?.[0];
                          if (narrativeIntro) {
                            const sentences = narrativeIntro.split('. ');
                            return sentences.slice(0, 2).join('. ') + '.';
                          }
                          return module?.description || 'To develop essential leadership skills and foster inclusive practices.';
                        })()}
                      </p>
                    </div>

                    {/* Learning Objectives */}
                    <div className="mb-3">
                      <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Objectives</h4>
                      <div className="space-y-1" style={{ fontSize: '0.9rem' }}>
                        {(() => {
                          const content = getModuleContentData(module.id);
                          const objectives = content?.learningPoints || [];
                          if (objectives.length > 0) {
                            return objectives.slice(0, 4).map((objective, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <span style={{ color: '#8B4513', fontWeight: 600, minWidth: '16px' }}>{index + 1}.</span>
                                <p style={{ fontFamily: 'serif', fontSize: '0.9rem', color: '#5D2E0F', lineHeight: '1.4' }}>
                                  {objective}
                                </p>
                              </div>
                            ));
                          }
                          return <p style={{ fontFamily: 'serif', fontSize: '0.9rem', color: '#8B4513', fontStyle: 'italic' }}>Learning objectives will be revealed in the module.</p>;
                        })()}
                      </div>
                    </div>

                    {/* Module Description - What You'll Do */}
                    <div className="mb-3">
                      <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>What You'll Do</h4>
                      <div style={{ 
                        fontFamily: 'serif',
                        fontSize: '0.95rem',
                        color: '#8B4513',
                        lineHeight: '1.6'
                      }}>
                        {(() => {
                          const content = getModuleContentData(module.id);
                          const activityDesc = content?.activityDescription;
                          const activityPrompts = content?.activityPrompts;
                          
                          if (activityDesc || activityPrompts) {
                            return (
                              <div className="space-y-2">
                                {activityDesc && (
                                  <p style={{ marginBottom: '0.5rem' }}>
                                    <strong style={{ color: '#5D2E0F' }}>Main Activity:</strong> {activityDesc}
                                  </p>
                                )}
                                {activityPrompts && activityPrompts.length > 0 && (
                                  <div>
                                    <p style={{ fontWeight: 600, color: '#5D2E0F', marginBottom: '0.25rem' }}>You will explore:</p>
                                    <ul style={{ paddingLeft: '1.25rem', listStyle: 'disc' }}>
                                      {activityPrompts.slice(0, 3).map((prompt, idx) => (
                                        <li key={idx} style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                                          {prompt}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            );
                          }
                          
                          // Fallback to enhanced description based on module
                          const descriptions: Record<string, string> = {
                            '1.1': 'You will complete a self-awareness assessment, create your personal leadership map, and engage in guided reflection exercises to identify your core values and emotional patterns.',
                            '1.2': 'You will craft your leadership story, identify pivotal moments that shaped your approach, and share experiences with your team to build deeper connections.',
                            '1.3': 'You will conduct a comprehensive values audit, align personal and organizational values, and develop strategies for values-based decision making.',
                            '1.4': 'You will practice emotional regulation techniques, map your emotional triggers, and develop your emotional intelligence action plan using the RULER framework.',
                            '2.1': 'You will assess your current systems, identify inefficiencies, and design streamlined processes that enhance productivity and team effectiveness.',
                            '2.2': 'You will create performance metrics, establish tracking systems, and develop dashboards to monitor progress toward your goals.',
                            '2.3': 'You will analyze workflow patterns, implement optimization strategies, and establish continuous improvement practices.',
                            '2.4': 'You will evaluate data systems, implement quality controls, and develop protocols for maintaining data integrity.',
                            '3.1': 'You will map stakeholder relationships, develop engagement strategies, and create communication plans for alignment.',
                            '3.2': 'You will conduct resource assessments, optimize allocation strategies, and develop sustainable resource management plans.',
                            '3.3': 'You will design change initiatives, build coalition support, and implement transformation strategies with measurable outcomes.',
                            '3.4': 'You will establish impact metrics, measure program effectiveness, and create sustainability plans for long-term success.',
                            '4.1': 'You will conduct retrospective analysis, identify lessons learned, and develop improvement strategies based on experience.',
                            '4.2': 'You will assess team wellness, implement restoration practices, and create balance between productivity and wellbeing.',
                            '4.3': 'You will document achievements, celebrate milestones, and establish recognition systems that motivate continued excellence.',
                            '4.4': 'You will synthesize learnings, plan future initiatives, and create roadmaps for sustained growth and development.'
                          };
                          
                          return (
                            <p>{descriptions[module.id] || module.description}</p>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                  
                  {/* Module Action Button */}
                  <div className="flex flex-col items-center gap-3 mt-4">
                    {/* Educator Spotlight Medallion */}
                    <div className="flex flex-col items-center mb-2">
                      <p
                        style={{
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: '#5D2E0F',
                          marginBottom: '0.5rem',
                          letterSpacing: '0.05em'
                        }}
                        className="font-bold text-[25px]">Educator Spotlight</p>
                      <button 
                        onClick={() => {
                          setSelectedModuleId(module.id);
                          setShowEducatorSpotlight(true);
                        }}
                        className="relative transition-all hover:scale-110 cursor-pointer"
                        style={{
                          width: '80px',
                          height: '80px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, #FFD700 0%, #B8860B 50%, #8B4513 100%)',
                          border: '4px solid #5D2E0F',
                          boxShadow: `
                            0 0 20px rgba(255, 215, 0, 0.6),
                            0 0 40px rgba(255, 215, 0, 0.4),
                            0 0 60px rgba(255, 215, 0, 0.2),
                            inset 0 0 20px rgba(139, 69, 19, 0.3)
                          `,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative'
                        }}
                        title="View Educator Spotlight"
                      >
                        {/* Inner medallion design */}
                        <div style={{
                          position: 'absolute',
                          width: '90%',
                          height: '90%',
                          borderRadius: '50%',
                          border: '2px solid rgba(255, 215, 0, 0.5)',
                          pointerEvents: 'none'
                        }} />
                        <div style={{
                          position: 'absolute',
                          width: '70%',
                          height: '70%',
                          borderRadius: '50%',
                          border: '1px solid rgba(184, 134, 11, 0.5)',
                          pointerEvents: 'none'
                        }} />
                        <PlayCircle className="h-8 w-8" style={{ color: '#5D2E0F', zIndex: 1 }} />
                      </button>
                    </div>
                    
                    {/* Start Module Button */}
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
      {/* Educator Spotlight Modal */}
      {showEducatorSpotlight && selectedModuleId && (
        <EducatorSpotlightModal 
          moduleId={selectedModuleId}
          onClose={() => {
            setShowEducatorSpotlight(false);
            setSelectedModuleId(null);
          }}
        />
      )}
    </div>
  );
}
