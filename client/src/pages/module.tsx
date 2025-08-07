import { useEffect, useState, useRef } from "react";
// Authentication removed - public access enabled
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle, Lock, LogIn } from "lucide-react";
// Auth utilities removed - no longer needed
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import VideoBackground from "@/components/video-background";
import ModuleContent from "@/components/module-content";
import { Module as ModuleType, UserProgress } from '@shared/schema';
import NoteTaking from "@/components/note-taking";
import ModulePreview from "@/components/module-preview";
import AchievementBadge from "@/components/achievement-badge";
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
// Authentication modal removed - no longer needed
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth-modal";
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import leatherTexture from '@assets/image_1754388545134.png';

// Import plate images for modules
import northPlate from '@assets/image_1754357215697.png';
import eastPlate from '@assets/image_1754358300549.png';
import southPlate from '@assets/image_1754358352193.png';
import westPlate from '@assets/image_1754358209430.png';

// Parchment background for all modules
function ParchmentBackground() {
  return (
    <div className="fixed inset-0 z-0"
         style={{
           backgroundImage: `url(${parchmentBackground})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }} />
  );
}

export default function Module() {
  const { moduleId } = useParams();
  // Public access enabled - no authentication required
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [startTime] = useState(Date.now());
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // Authentication modal removed
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Helper function to get correct unit route
  const getUnitRoute = (unitId: string) => {
    // Use shortcut routes for consistency
    const shortcuts: Record<string, string> = {
      'north': '/north',
      'east': '/east', 
      'south': '/south',
      'west': '/west'
    };
    return shortcuts[unitId] || `/unit/${unitId}`;
  };

  const { data: module, isLoading: moduleLoading } = useQuery<ModuleType>({
    queryKey: [`/api/modules/${moduleId}`],
    retry: false,
  });

  const { data: progress } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress/user", module?.unitId],
    enabled: !!module,
    retry: false,
  });

  // Check authentication status
  const { data: user } = useQuery({
    queryKey: ["/api/user"],
    retry: false,
  });
  const isAuthenticated = !!user;

  // Get unit plate image
  const getPlateImage = () => {
    if (!module?.unitId) return northPlate;
    
    switch (module.unitId) {
      case 'north': return northPlate;
      case 'east': return eastPlate;
      case 'south': return southPlate;
      case 'west': return westPlate;
      default: return northPlate;
    }
  };

  const plateImage = getPlateImage();

  const updateProgressMutation = useMutation({
    mutationFn: async (data: { moduleId: string; completed: boolean; timeSpent: number; data?: Record<string, unknown> }) => {
      return await apiRequest("/api/progress", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress/user", module?.unitId] });
      toast({
        title: "Progress saved",
        description: "Your progress has been saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  // No longer redirect - allow unauthenticated viewing

  const handleComplete = () => {
    if (!moduleId) return;
    
    const timeSpent = Math.round((Date.now() - startTime) / 60000); // Convert to minutes
    
    updateProgressMutation.mutate({
      moduleId,
      completed: true,
      timeSpent,
    });
  };

  const handleSaveProgress = (data?: any) => {
    if (!moduleId) return;
    
    const timeSpent = Math.round((Date.now() - startTime) / 60000);
    
    updateProgressMutation.mutate({
      moduleId,
      completed: false,
      timeSpent,
      data,
    });
  };

  // Module content sections following STAR Compass framework
  const getModuleSections = () => {
    if (!module) return [];
    
    return [
      { name: "Welcome & Onboarding", component: "grounding-ritual" },
      { name: "Educator Spotlight", component: "educator-spotlight" },
      { name: "Overview", component: "overview" },
      { name: "Phase 1: Sensing", component: "sensing" },
      { name: "Phase 2: Tracking", component: "tracking" },
      { name: "Phase 3: Aligning", component: "aligning" },
      { name: "Phase 4: Restoring", component: "restoring" },
      { name: "Module Artifact", component: "artifact" },
      { name: "Completion", component: "completion" }
    ];
  };

  const moduleSections = getModuleSections();

  // Handle horizontal scroll for section navigation
  const handleSectionScroll = (index: number) => {
    setCurrentSectionIndex(index);
    if (containerRef.current) {
      const sectionWidth = window.innerWidth;
      containerRef.current.scrollTo({
        left: sectionWidth * index,
        behavior: 'smooth'
      });
    }
  };

  // Show loading state while module data is being fetched
  if (moduleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center overflow-auto"
           style={{
             backgroundImage: `url(${parchmentBackground})`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             backgroundAttachment: 'fixed'
           }}>
        <div className="text-center p-8 rounded-lg"
             style={{ 
               backgroundColor: 'rgba(255, 248, 230, 0.9)',
               border: '2px solid #8B4513',
               boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
             }}>
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-400 mx-auto mb-4"></div>
          <h2 style={{ 
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#5D2E0F'
          }}>Loading Module...</h2>
        </div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center overflow-auto"
           style={{
             backgroundImage: `url(${parchmentBackground})`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             backgroundAttachment: 'fixed'
           }}>
        <div className="text-center p-8 rounded-lg"
             style={{ 
               backgroundColor: 'rgba(255, 248, 230, 0.9)',
               border: '2px solid #8B4513',
               boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
             }}>
          <h2 style={{ 
            fontFamily: 'Playfair Display, serif',
            fontSize: '2rem',
            fontWeight: 700,
            color: '#5D2E0F',
            marginBottom: '1rem'
          }}>Module not found</h2>
          <Link href="/">
            <button className="px-6 py-3 rounded-lg transition-all hover:scale-105"
                    style={{ 
                      backgroundColor: '#8B4513',
                      color: '#FFF8E6',
                      fontFamily: 'Playfair Display, serif',
                      border: '2px solid #5D2E0F',
                      boxShadow: '0 2px 4px rgba(93, 46, 15, 0.3)'
                    }}>Back to Dashboard</button>
          </Link>
        </div>
      </div>
    );
  }

  const currentProgress = progress?.find(p => p.moduleId === moduleId);
  const isCompleted = currentProgress?.completed || false;

  // Check if this is a professional module (1.1 to 4.8)
  const isProfessionalModule = module?.id?.match(/^[1-4]\.[1-8]$/);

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
            <Link href={getUnitRoute(module?.unitId || '')}>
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
                <span className="hidden sm:inline">Back to Unit</span>
                <span className="sm:hidden">Back</span>
              </button>
            </Link>
          </div>
          
          {/* Center Module Plate Image */}
          <div className="flex items-center flex-1 justify-center mx-2">
            <img 
              src={plateImage} 
              alt={`Module ${module.id}`} 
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
                  {isCompleted ? 'Completed' : 'In Progress'}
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
              className="px-2 md:px-4 py-1 md:py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-1 md:gap-2"
              style={{
                backgroundColor: '#8B4513',
                color: '#FFF8E6',
                fontFamily: 'Playfair Display, serif',
                fontWeight: 600,
                border: '2px solid #5D2E0F',
                boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)',
                fontSize: 'clamp(0.75rem, 2vw, 1rem)'
              }}
            >
              <LogIn className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Sign In</span>
              <span className="sm:hidden">Login</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Horizontal Module Sections Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - clamp(140px, 20vw, 180px))',
          scrollBehavior: 'smooth',
          perspective: '2000px',
          perspectiveOrigin: 'center center'
        }}
        onScroll={(e) => {
          const scrollLeft = e.currentTarget.scrollLeft;
          const sectionWidth = e.currentTarget.offsetWidth;
          const newIndex = Math.round(scrollLeft / sectionWidth);
          setCurrentSectionIndex(newIndex);
        }}
      >
        {moduleSections.map((section, index) => {
          const isActive = index === currentSectionIndex;

          return (
            <div
              key={section.name}
              data-module-index={index}
              className="min-w-full snap-center flex items-center justify-center p-8"
              style={{
                perspective: '1000px'
              }}
            >
              <div
                className={`relative transition-all transform-gpu`}
                style={{
                  width: 'clamp(95%, 90vw, 90%)',
                  maxWidth: '800px',
                  height: 'clamp(50vh, 70vh, 75vh)',
                  transformStyle: 'preserve-3d',
                  transform: isActive 
                    ? 'rotateY(0deg) scale(1) translateZ(0)' 
                    : index < currentSectionIndex 
                      ? 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)' 
                      : 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)',
                  opacity: isActive ? 1 : 0.5,
                  transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
                }}
              >
                {/* Section Card */}
                <div
                  className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                  style={{
                    backgroundColor: 'rgba(255, 248, 230, 0.95)',
                    border: '3px solid #8B4513',
                    boxShadow: isActive ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                    backfaceVisibility: 'hidden',
                    background: 'linear-gradient(135deg, rgba(255, 248, 230, 0.98) 0%, rgba(255, 243, 210, 0.95) 100%)',
                    borderImage: 'linear-gradient(135deg, #8B4513, #5D2E0F) 1'
                  }}
                >
                  {/* Section Header */}
                  <div className="flex items-center justify-between mb-6 flex-shrink-0">
                    <h2 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: '#5D2E0F'
                    }}>
                      {section.name}
                    </h2>
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1rem',
                      color: '#8B4513',
                      fontWeight: 600
                    }}>
                      {index + 1} of {moduleSections.length}
                    </span>
                  </div>
                  
                  {/* Section Content */}
                  <div className="flex-1 overflow-y-auto">
                    {section.component === "grounding-ritual" && (
                      <div className="space-y-6">
                        <div className="text-center space-y-6">
                          <h1 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '3rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
                            letterSpacing: '0.05em',
                            marginBottom: '1rem'
                          }}>{module?.title}</h1>
                          
                          <p style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.25rem',
                            fontStyle: 'italic',
                            color: '#8B4513',
                            marginBottom: '2rem',
                            lineHeight: '1.6'
                          }}>{module?.description}</p>
                          
                          <div className="flex justify-center gap-8 flex-wrap">
                            <div className="text-center">
                              <span style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem' }}>Duration: </span>
                              <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, fontSize: '1rem' }}>{module?.estimatedDuration || 60} min</span>
                            </div>
                            {currentProgress?.timeSpent && (
                              <div className="text-center">
                                <span style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem' }}>Time spent: </span>
                                <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, fontSize: '1rem' }}>{currentProgress.timeSpent} min</span>
                              </div>
                            )}
                            {isCompleted && (
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5" style={{ color: '#2ECC40' }} />
                                <span style={{ fontFamily: 'serif', color: '#2ECC40', fontWeight: 600, fontSize: '1rem' }}>Completed</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="p-6 rounded-lg mt-8"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h4 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: '#5D2E0F',
                            marginBottom: '1rem'
                          }}>Grounding Ritual</h4>
                          <p style={{ 
                            fontFamily: 'serif',
                            color: '#8B4513',
                            lineHeight: '1.6',
                            fontSize: '1rem',
                            marginBottom: '1.5rem'
                          }}>
                            Welcome to {module?.title}. This module guides your team through interactive activities 
                            to create practical tools you can use in your work.
                          </p>
                          <div className="space-y-4">
                            <div>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Team Name</h5>
                              <input 
                                type="text" 
                                placeholder="Enter your team name"
                                className="w-full p-3 rounded-lg"
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.9)',
                                  border: '2px solid #8B4513',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif'
                                }}
                              />
                            </div>
                            <div>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                💡 Your work is automatically saved to your browser. You can return anytime to continue.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "educator-spotlight" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.75rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem',
                            textAlign: 'center'
                          }}>Educator Spotlight</h3>
                          
                          <div className="text-center mb-6">
                            <div className="inline-block p-4 rounded-full"
                                 style={{
                                   backgroundColor: 'rgba(255, 215, 0, 0.2)',
                                   border: '3px solid #8B4513'
                                 }}>
                              <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                backgroundColor: '#8B4513',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#FFF8E6',
                                fontSize: '3rem',
                                fontWeight: 'bold'
                              }}>
                                👤
                              </div>
                            </div>
                          </div>
                          
                          <h4 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            color: '#5D2E0F',
                            textAlign: 'center',
                            marginBottom: '1rem'
                          }}>Featured Leader</h4>
                          
                          <p style={{ 
                            fontFamily: 'serif',
                            color: '#8B4513',
                            lineHeight: '1.8',
                            fontSize: '1rem',
                            textAlign: 'center',
                            fontStyle: 'italic',
                            marginBottom: '2rem'
                          }}>
                            "Leadership is about making others better as a result of your presence and 
                            making sure that impact lasts in your absence."
                          </p>
                          
                          <div className="p-4 rounded-lg"
                               style={{
                                 backgroundColor: 'rgba(255, 248, 230, 0.9)',
                                 border: '1px solid rgba(139, 69, 19, 0.3)'
                               }}>
                            <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Biography</h5>
                            <p style={{ 
                              fontFamily: 'serif',
                              color: '#8B4513',
                              lineHeight: '1.6',
                              fontSize: '0.95rem'
                            }}>
                              This leader exemplifies the principles of inclusive leadership through their innovative 
                              approaches to education and community building. Their work demonstrates how the STAR Compass 
                              framework can be applied to create lasting positive change in educational settings.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "overview" && (
                      <div className="space-y-6">
                        <div style={{ 
                          fontFamily: 'serif',
                          fontSize: '1.125rem',
                          color: '#8B4513',
                          lineHeight: '1.8',
                          marginBottom: '2rem'
                        }}>
                          {module?.description}
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex justify-between" style={{ fontSize: '1rem', color: '#8B4513' }}>
                            <span style={{ fontWeight: 600 }}>Duration:</span>
                            <span>{module?.estimatedDuration || 60} minutes</span>
                          </div>
                          {currentProgress?.timeSpent && (
                            <div className="flex justify-between" style={{ fontSize: '1rem', color: '#8B4513' }}>
                              <span style={{ fontWeight: 600 }}>Time spent:</span>
                              <span>{currentProgress.timeSpent} minutes</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h4 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: '#5D2E0F',
                            marginBottom: '1rem'
                          }}>Module Overview</h4>
                          <p style={{ 
                            fontFamily: 'serif',
                            color: '#8B4513',
                            lineHeight: '1.6'
                          }}>
                            This module is designed to guide you through key leadership concepts with interactive content, 
                            practical activities, and reflective exercises. Navigate through each section using the scrollbar below.
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "sensing" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem'
                          }}>Phase 1: Sensing 🌱</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Participants will be able to identify and map the key stakeholders in their ecosystem.</p>
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Theoretical Anchor</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>The sensing phase helps us gather initial information and understand our environment through observation and inquiry.</p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Core Activity: Stakeholder Mapping 🗺️</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>Instructions: Add your key stakeholders to the map below.</p>
                              <textarea 
                                placeholder="List your stakeholders here..."
                                className="w-full p-3 rounded-lg"
                                rows={6}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic' }}>"How might understanding your stakeholder ecosystem help you create more inclusive practices?"</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "tracking" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem'
                          }}>Phase 2: Tracking 📊</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Participants will analyze patterns and track progress toward inclusive goals.</p>
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Theoretical Anchor</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Tracking involves monitoring patterns, measuring progress, and documenting evidence of change over time.</p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Core Activity: Progress Tracker 📈</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>Instructions: Document your observations and track key metrics.</p>
                              <textarea 
                                placeholder="Record your tracking data here..."
                                className="w-full p-3 rounded-lg"
                                rows={6}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic' }}>"What patterns do you notice in your data? How might these inform your next steps?"</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "aligning" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem'
                          }}>Phase 3: Aligning 🎯</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Participants will align their actions with inclusive values and organizational goals.</p>
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Theoretical Anchor</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Alignment ensures that individual actions contribute to collective goals and shared vision.</p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Core Activity: Values Alignment 🧭</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>Instructions: Map your actions to your core values and goals.</p>
                              <textarea 
                                placeholder="Describe how your actions align with inclusive values..."
                                className="w-full p-3 rounded-lg"
                                rows={6}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic' }}>"How can you ensure your daily practices align with your commitment to inclusion?"
                              </p>
                            </div>
                            
                            <div className="p-4 rounded border-2 border-dashed border-amber-600/40">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '0.5rem'
                              }}>Practical Exercise</h5>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.95rem'
                              }}>
                                Complete the leadership assessment and identify your primary and secondary strengths.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "restoring" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(139, 69, 19, 0.1)',
                               border: '2px solid rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem'
                          }}>Phase 4: Restoring 🌟</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Participants will identify restorative practices that repair harm and rebuild trust.</p>
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Theoretical Anchor</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>Restoration focuses on healing, repairing relationships, and celebrating progress toward inclusive communities.</p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Core Activity: Restorative Practices 💝</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>Instructions: Identify actions to repair, restore, and rejoice in your community.</p>
                              <textarea 
                                placeholder="Describe restorative practices for your context..."
                                className="w-full p-3 rounded-lg"
                                rows={6}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic' }}>"How can restorative practices strengthen inclusive leadership in your organization?"</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "artifact" && (
                      <div className="space-y-6">
                        <div className="p-6 rounded-lg"
                             style={{
                               backgroundColor: 'rgba(255, 248, 230, 0.95)',
                               border: '3px solid #8B4513',
                               boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                             }}>
                          <h3 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.75rem',
                            fontWeight: 700,
                            color: '#5D2E0F',
                            marginBottom: '1.5rem',
                            textAlign: 'center'
                          }}>Module Artifact 📄</h3>
                          
                          <h4 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: '#5D2E0F',
                            marginBottom: '1rem'
                          }}>Your Team's Work Summary</h4>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Sensing Insights</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem' }}>Your stakeholder mapping results...</p>
                            </div>
                            
                            <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Tracking Data</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem' }}>Your progress tracking findings...</p>
                            </div>
                            
                            <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Alignment Actions</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem' }}>Your values alignment plan...</p>
                            </div>
                            
                            <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Restorative Practices</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem' }}>Your restoration strategies...</p>
                            </div>
                          </div>
                          
                          <button 
                            className="w-full mt-6 px-4 py-3 rounded-lg transition-all hover:scale-105"
                            style={{ 
                              backgroundColor: '#8B4513',
                              color: '#FFF8E6',
                              fontFamily: 'Playfair Display, serif',
                              fontSize: '1.125rem',
                              fontWeight: 600,
                              border: '2px solid #5D2E0F',
                              boxShadow: '0 2px 4px rgba(93, 46, 15, 0.3)'
                            }}
                          >
                            Download Artifact (PDF)
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "completion" && (
                      <div className="space-y-6 text-center">
                        <div className="p-8">
                          {isCompleted ? (
                            <div>
                              <CheckCircle className="h-16 w-16 mx-auto mb-4" style={{ color: '#2ECC40' }} />
                              <h3 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                color: '#2ECC40',
                                marginBottom: '1rem'
                              }}>Module Completed!</h3>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                marginBottom: '2rem'
                              }}>
                                Congratulations on completing this module. Your progress has been saved.
                              </p>
                            </div>
                          ) : (
                            <div>
                              <h3 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Ready to Complete?</h3>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                marginBottom: '2rem'
                              }}>
                                Once you mark this module as complete, your progress will be saved and you can move to the next module.
                              </p>
                              <button
                                onClick={handleComplete}
                                disabled={updateProgressMutation.isPending}
                                className="px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
                                style={{ 
                                  backgroundColor: '#8B4513',
                                  color: '#FFF8E6',
                                  fontFamily: 'Playfair Display, serif',
                                  fontSize: '1.25rem',
                                  border: '3px solid #5D2E0F',
                                  boxShadow: '0 4px 8px rgba(93, 46, 15, 0.4)',
                                  opacity: updateProgressMutation.isPending ? 0.6 : 1
                                }}
                              >
                                {updateProgressMutation.isPending ? 'Saving...' : 'Complete Module'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Horizontal Victorian Scroller - THE ONLY SCROLLER TYPE ALLOWED */}
      <HorizontalVictorianScrollbar
        totalModules={moduleSections.length}
        currentModule={currentSectionIndex}
        onModuleChange={(index) => {
          setCurrentSectionIndex(index);
          if (containerRef.current) {
            const sectionWidth = containerRef.current.offsetWidth;
            containerRef.current.scrollTo({
              left: index * sectionWidth,
              behavior: 'smooth'
            });
          }
        }}
        modulePrefix="Section"
      />

      {/* Achievement badge overlay */}
      {isCompleted && (
        <AchievementBadge 
          achievements={[{
            id: `module-completion-${module?.id}`,
            title: "Module Completed!",
            description: `You've successfully completed ${module?.title}`,
            type: "completion",
            icon: "trophy"
          }]}
          showAll={true}
        />
      )}
      
      {/* Authentication Modal */}
      <AuthModal 
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        title="Sign in to Access Full Features"
        description="Please sign in with your Google or Microsoft account to save your progress and access all module features."
      />
      </div>
    </div>
  );
}
