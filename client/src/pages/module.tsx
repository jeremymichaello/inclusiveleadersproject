import { useEffect, useState, useRef, useCallback } from "react";
// Authentication removed - public access enabled
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle, Lock, LogIn, Users, Plus, UserCircle } from "lucide-react";
// Auth utilities removed - no longer needed
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import VideoBackground from "@/components/video-background";
import ModuleContent from "@/components/module-content";
import { Module as ModuleType, UserProgress, Team } from '@shared/schema';
import NoteTaking from "@/components/note-taking";
import ModulePreview from "@/components/module-preview";
import AchievementBadge from "@/components/achievement-badge";
import HorizontalVictorianScrollbar from '@/components/horizontal-victorian-scrollbar';
// Authentication modal removed - no longer needed
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth-modal";
import ModuleSpecificTimeline from "@/components/module-specific-timeline";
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
  // Time tracking removed per user request
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // Authentication modal removed
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Team collaboration state
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [teamContributions, setTeamContributions] = useState<Record<string, string>>({});
  const [showTeamSelector, setShowTeamSelector] = useState(false);
  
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
  
  // Get user's teams
  const { data: userTeams } = useQuery<Team[]>({
    queryKey: ["/api/teams/my"],
    enabled: isAuthenticated,
    retry: false,
  });
  
  // Get team contributions for the current module
  const { data: currentContributions } = useQuery({
    queryKey: [`/api/teams/${selectedTeam?.id}/modules/${moduleId}/contributions`],
    enabled: !!selectedTeam && !!moduleId,
    retry: false,
  });
  
  // Load team contributions into state when data changes
  useEffect(() => {
    if (currentContributions && Array.isArray(currentContributions)) {
      const contributions: Record<string, string> = {};
      currentContributions.forEach((contrib: any) => {
        if (contrib.contributions && Array.isArray(contrib.contributions)) {
          contrib.contributions.forEach((item: any, index: number) => {
            contributions[`${contrib.userId}_${index}`] = item;
          });
        }
      });
      setTeamContributions(contributions);
    }
  }, [currentContributions]);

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
    
    updateProgressMutation.mutate({
      moduleId,
      completed: true,
      timeSpent: 0,
    });
  };

  const handleSaveProgress = (data?: any) => {
    if (!moduleId) return;
    
    updateProgressMutation.mutate({
      moduleId,
      completed: false,
      timeSpent: 0,
      data,
    });
  };
  
  // Team contribution mutation
  const saveTeamContributionMutation = useMutation({
    mutationFn: async ({ teamId, moduleId, contributions }: { teamId: string; moduleId: string; contributions: string[] }) => {
      return await apiRequest(`/api/teams/${teamId}/modules/${moduleId}/contributions`, {
        method: "POST",
        body: JSON.stringify({ contributions }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/teams/${selectedTeam?.id}/modules/${moduleId}/contributions`] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save team contribution. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Debounced team contribution save function
  const debouncedSave = useCallback(
    debounce((field: string, value: string) => {
      if (!selectedTeam || !moduleId || !isAuthenticated) return;
      
      const updatedContributions = { ...teamContributions, [field]: value };
      const contributionsArray = Object.values(updatedContributions).filter(Boolean);
      
      saveTeamContributionMutation.mutate({
        teamId: selectedTeam.id,
        moduleId,
        contributions: contributionsArray,
      });
    }, 1000),
    [selectedTeam, moduleId, teamContributions, isAuthenticated]
  );
  
  // Handle team contribution input changes
  const handleTeamContributionChange = (field: string, value: string) => {
    setTeamContributions(prev => ({ ...prev, [field]: value }));
    if (isAuthenticated && selectedTeam) {
      debouncedSave(field, value);
    }
  };
  
  // Simple debounce utility
  function debounce(func: Function, wait: number) {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Module content sections following STAR Compass framework
  const getModuleSections = () => {
    if (!module) return [];
    
    // Customize phase names based on module
    if (module.id === '1.3') {
      // Cynefin Framework phases for Module 1.3
      return [
        { name: "Welcome & Onboarding", component: "grounding-ritual" },
        { name: "Team Timeline Guide", component: "timeline" },
        { name: "Overview", component: "overview" },
        { name: "Phase 1: Simple Domain", component: "sensing" },
        { name: "Phase 2: Complicated Domain", component: "tracking" },
        { name: "Phase 3: Complex Domain", component: "aligning" },
        { name: "Phase 4: Chaotic Domain", component: "restoring" },
        { name: "Phase 5: Applying Cynefin", component: "application" },
        { name: "Artifact", component: "artifact" },
        { name: "Completion", component: "completion" }
      ];
    }
    
    if (module.id === '1.4') {
      // Art of Gathering phases for Module 1.4
      return [
        { name: "Welcome & Onboarding", component: "grounding-ritual" },
        { name: "Team Timeline Guide", component: "timeline" },
        { name: "Overview", component: "overview" },
        { name: "Phase 1: Specific Purpose", component: "sensing" },
        { name: "Phase 2: Generous Authority", component: "tracking" },
        { name: "Phase 3: Never Start with Logistics", component: "aligning" },
        { name: "Phase 4: Creating Rituals", component: "restoring" },
        { name: "Phase 5: Transformative Gatherings", component: "application" },
        { name: "Artifact", component: "artifact" },
        { name: "Completion", component: "completion" }
      ];
    }
    
    return [
      { name: "Welcome & Onboarding", component: "grounding-ritual" },
      { name: "Team Timeline Guide", component: "timeline" },
      { name: "Overview", component: "overview" },
      { name: "Phase 1: WHY - Your Purpose", component: "sensing" },
      { name: "Phase 2: HOW - Your Process", component: "tracking" },
      { name: "Phase 3: WHAT - Your Impact", component: "aligning" },
      { name: "Phase 4: Integration", component: "restoring" },
      { name: "Phase 5: Application", component: "application" },
      { name: "Artifact", component: "artifact" },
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
      
      {/* Table of Contents Bar */}
      <div className="relative z-20 w-full flex-shrink-0"
           style={{
             background: 'rgba(255, 243, 210, 0.95)',
             borderBottom: '2px solid #8B4513',
             boxShadow: '0 2px 8px rgba(139, 69, 19, 0.3)',
             padding: 'clamp(0.5rem, 1vw, 1rem) clamp(1rem, 2vw, 2rem)'
           }}>
        <nav className="flex items-center justify-center gap-1 md:gap-2 overflow-x-auto">
          {moduleSections.map((section, index) => {
            const isActive = currentSectionIndex === index;
            
            return (
              <button
                key={section.name}
                onClick={() => handleSectionScroll(index)}
                className="px-2 md:px-3 py-1 md:py-2 rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-400/50 flex-shrink-0"
                title={section.name}
                style={{
                  backgroundColor: isActive 
                    ? 'rgba(139, 69, 19, 0.2)' 
                    : 'rgba(255, 248, 230, 0.9)',
                  border: isActive 
                    ? '2px solid #8B4513' 
                    : '2px solid #D2691E',
                  color: isActive 
                    ? '#8B4513' 
                    : '#5D2E0F',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: 'clamp(0.65rem, 1.2vw, 0.85rem)',
                  boxShadow: isActive 
                    ? '0 4px 12px rgba(139, 69, 19, 0.4)' 
                    : '0 2px 6px rgba(139, 69, 19, 0.2)',
                  minWidth: 'fit-content'
                }}
              >
                <span className="whitespace-nowrap">
                  <span className="hidden lg:inline">{section.name}</span>
                  <span className="lg:hidden">
                    {section.name.includes('Phase') ? section.name.split(':')[0] : 
                     section.name === 'Welcome & Onboarding' ? 'Welcome' :
                     section.name === 'Team Timeline Guide' ? 'Timeline' :
                     section.name}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto custom-vertical-scrollbar">
        {/* Horizontal Module Sections Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - clamp(180px, 25vw, 260px))',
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
                  className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto custom-vertical-scrollbar"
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
                  
                  {/* Section Content with Internal Vertical Scrollbar */}
                  <div className="flex-1 overflow-y-auto custom-vertical-scrollbar" 
                       style={{
                         maxHeight: 'calc(100vh - 260px)',
                         paddingRight: '10px',
                         marginRight: '5px'
                       }}>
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
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Team Collaboration</h5>
                              {isAuthenticated ? (
                                <div className="space-y-3">
                                  {selectedTeam ? (
                                    <div className="flex items-center justify-between p-3 rounded-lg" 
                                         style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)', border: '1px solid rgba(139, 69, 19, 0.3)' }}>
                                      <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4" style={{ color: '#8B4513' }} />
                                        <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>{selectedTeam.name}</span>
                                      </div>
                                      <button 
                                        onClick={() => setShowTeamSelector(true)}
                                        className="text-xs px-2 py-1 rounded" 
                                        style={{ backgroundColor: '#8B4513', color: '#FFF8E6' }}>
                                        Change Team
                                      </button>
                                    </div>
                                  ) : (
                                    <button 
                                      onClick={() => setShowTeamSelector(true)}
                                      className="w-full p-3 rounded-lg border-2 border-dashed transition-all hover:bg-opacity-80" 
                                      style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', borderColor: '#8B4513', color: '#8B4513' }}>
                                      <Plus className="h-4 w-4 mx-auto mb-1" />
                                      <span style={{ fontFamily: 'serif', fontSize: '0.9rem' }}>Select or Create Team</span>
                                    </button>
                                  )}
                                  {showTeamSelector && (
                                    <div className="p-4 rounded-lg border" style={{ backgroundColor: 'rgba(255, 248, 230, 0.95)', borderColor: '#8B4513' }}>
                                      <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Select Team</h6>
                                      {userTeams && userTeams.length > 0 ? (
                                        <div className="space-y-2">
                                          {userTeams.map((team: Team) => (
                                            <button
                                              key={team.id}
                                              onClick={() => {
                                                setSelectedTeam(team);
                                                setShowTeamSelector(false);
                                              }}
                                              className="w-full text-left p-2 rounded transition-all hover:bg-opacity-80"
                                              style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)', color: '#5D2E0F' }}
                                            >
                                              {team.name}
                                            </button>
                                          ))}
                                        </div>
                                      ) : (
                                        <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                          No teams found. Create or join a team at the unit page first.
                                        </p>
                                      )}
                                      <button 
                                        onClick={() => setShowTeamSelector(false)}
                                        className="mt-3 px-3 py-1 rounded text-xs" 
                                        style={{ backgroundColor: '#8B4513', color: '#FFF8E6' }}>
                                        Cancel
                                      </button>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem' }}>
                                    Sign in to collaborate with your team and save shared work.
                                  </p>
                                </div>
                              )}
                            </div>
                            {/* Deep Reflection Section */}
                            <div className="space-y-6">
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, fontSize: '1.3rem', color: '#5D2E0F', marginBottom: '1rem' }}>Comprehensive Grounding & Reflection</h5>
                              
                              {/* Breathing Exercise */}
                              <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '1px solid rgba(139, 69, 19, 0.3)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Centering Breath</h6>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                  Take 3 deep breaths: Inhale for 4 counts, hold for 4, exhale for 6, pause for 2.
                                </p>
                                <button 
                                  className="px-3 py-1 rounded text-sm hover:opacity-80 transition-opacity"
                                  style={{ backgroundColor: '#8B4513', color: '#FFF8E6' }}
                                  onClick={() => alert('Starting guided breathing exercise...')}
                                >
                                  Start Guided Breathing
                                </button>
                              </div>
                              
                              {/* Body Scan */}
                              <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Body Awareness Check</h6>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                                  Notice your physical presence. Release tension from your shoulders, jaw, and hands.
                                </p>
                                <textarea 
                                  placeholder="What sensations do you notice in your body right now?"
                                  className="w-full p-2 rounded"
                                  rows={2}
                                  style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                    border: '1px solid rgba(139, 69, 19, 0.3)',
                                    color: '#5D2E0F',
                                    fontFamily: 'serif',
                                    fontSize: '0.9rem',
                                    resize: 'vertical'
                                  }}
                                />
                              </div>
                              
                              {/* Intention Setting */}
                              <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '1px solid rgba(139, 69, 19, 0.3)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Intention</h6>
                                <textarea 
                                  placeholder="What do you hope to learn or discover in this module?"
                                  className="w-full p-2 rounded"
                                  rows={2}
                                  style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                    border: '1px solid rgba(139, 69, 19, 0.3)',
                                    color: '#5D2E0F',
                                    fontFamily: 'serif',
                                    fontSize: '0.9rem',
                                    resize: 'vertical'
                                  }}
                                />
                              </div>
                              
                              {/* Gratitude */}
                              <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Gratitude Practice</h6>
                                <div className="space-y-2">
                                  <input 
                                    type="text"
                                    placeholder="Name one person who inspires your leadership..."
                                    className="w-full p-2 rounded"
                                    style={{
                                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      fontSize: '0.9rem'
                                    }}
                                  />
                                  <input 
                                    type="text"
                                    placeholder="Acknowledge one recent growth moment..."
                                    className="w-full p-2 rounded"
                                    style={{
                                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      fontSize: '0.9rem'
                                    }}
                                  />
                                </div>
                              </div>
                              
                              {/* Deep Reflection Questions */}
                              <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '1px solid rgba(139, 69, 19, 0.3)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.75rem' }}>Deep Reflection Prompts</h6>
                                <div className="space-y-3">
                                  <div>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                      "What aspect of my leadership feels most alive right now?"
                                    </p>
                                    <textarea 
                                      className="w-full p-2 rounded"
                                      rows={2}
                                      style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        border: '1px solid rgba(139, 69, 19, 0.3)',
                                        color: '#5D2E0F',
                                        fontFamily: 'serif',
                                        fontSize: '0.9rem',
                                        resize: 'vertical'
                                      }}
                                    />
                                  </div>
                                  <div>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                      "Where do I feel called to grow?"
                                    </p>
                                    <textarea 
                                      className="w-full p-2 rounded"
                                      rows={2}
                                      style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        border: '1px solid rgba(139, 69, 19, 0.3)',
                                        color: '#5D2E0F',
                                        fontFamily: 'serif',
                                        fontSize: '0.9rem',
                                        resize: 'vertical'
                                      }}
                                    />
                                  </div>
                                  <div>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                      "What wisdom from my experience can I bring to this learning?"
                                    </p>
                                    <textarea 
                                      className="w-full p-2 rounded"
                                      rows={2}
                                      style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        border: '1px solid rgba(139, 69, 19, 0.3)',
                                        color: '#5D2E0F',
                                        fontFamily: 'serif',
                                        fontSize: '0.9rem',
                                        resize: 'vertical'
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                              
                              {/* Affirmation */}
                              <div className="p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                                <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Closing Affirmation</h6>
                                <p style={{ 
                                  fontFamily: 'Playfair Display, serif',
                                  color: '#8B4513',
                                  fontSize: '1rem',
                                  lineHeight: '1.6',
                                  fontStyle: 'italic'
                                }}>
                                  "I am grounded, present, and open to new insights. 
                                  I trust my journey and embrace this opportunity for growth."
                                </p>
                              </div>
                            </div>
                            <div>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                Your work is automatically saved to your browser. You can return anytime to continue.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "timeline" && (
                      <ModuleSpecificTimeline 
                        moduleId={module.id} 
                        moduleTitle={module.title}
                      />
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
                            lineHeight: '1.6',
                            marginBottom: '1.5rem'
                          }}>
                            This module is designed to guide you through key leadership concepts with interactive content, 
                            practical activities, and reflective exercises. Navigate through each section using the scrollbar below.
                          </p>
                          
                          {/* Module-specific Featured Video */}
                          {module.id === '1.1' ? (
                            // Simon Sinek for Module 1.1 only
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Video: How Great Leaders Inspire Action</h5>
                              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                <iframe
                                  src="https://embed.ted.com/talks/simon_sinek_how_great_leaders_inspire_action"
                                  title="Simon Sinek: How Great Leaders Inspire Action"
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                fontStyle: 'italic',
                                marginTop: '0.75rem'
                              }}>
                                Simon Sinek explains how great leaders inspire everyone to take action by starting with WHY. 
                                This foundational concept demonstrates how the Golden Circle framework can transform leadership.
                              </p>
                            </div>
                          ) : module.id === '1.2' ? (
                            // Marshall Ganz for Module 1.2
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Video: The Power of Story in Social Movements</h5>
                              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                <iframe
                                  src="https://www.youtube.com/embed/g7CW_10C7lQ"
                                  title="Marshall Ganz: The Power of Story in Social Movements"
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                fontStyle: 'italic',
                                marginTop: '0.75rem'
                              }}>
                                Marshall Ganz teaches how narrative structures - Story of Self, Story of Us, and Story of Now - 
                                create the emotional foundation for collective action and social change.
                              </p>
                            </div>
                          ) : module.id === '1.3' ? (
                            // Dave Snowden's Cynefin Framework for Module 1.3
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Video: The Cynefin Framework for Decision-Making</h5>
                              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                <iframe
                                  src="https://www.youtube.com/embed/N7oz366X0-8"
                                  title="Dave Snowden: The Cynefin Framework"
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                fontStyle: 'italic',
                                marginTop: '0.75rem'
                              }}>
                                Dave Snowden explains the Cynefin Framework, a revolutionary approach to understanding complexity 
                                that helps leaders navigate different contexts - from the simple to the chaotic.
                              </p>
                            </div>
                          ) : module.id === '1.4' ? (
                            // Priya Parker for Module 1.4
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Video: 3 Steps to Transform Gatherings</h5>
                              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                <iframe
                                  src="https://embed.ted.com/talks/priya_parker_3_steps_to_turn_everyday_get_togethers_into_transformative_gatherings"
                                  title="Priya Parker: 3 Steps to Turn Everyday Get-Togethers into Transformative Gatherings"
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                fontStyle: 'italic',
                                marginTop: '0.75rem'
                              }}>
                                Priya Parker reveals how to turn routine meetings and gatherings into transformative experiences 
                                through specific purpose, generous authority, and meaningful connection.
                              </p>
                            </div>
                          ) : module.id === '1.5' ? (
                            // Dr. Travis Maclin for Module 1.5
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Video: Granitification vs Assimilation</h5>
                              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                <iframe
                                  src="https://www.youtube.com/embed/QXsWFgWQr_Y"
                                  title="Dr. Travis Maclin: Granitification"
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                fontStyle: 'italic',
                                marginTop: '0.75rem'
                              }}>
                                Dr. Travis Maclin introduces the concept of 'granitification' - preserving and valuing differences 
                                rather than assimilating them, creating richer, more vibrant organizational cultures where diversity strengthens unity.
                              </p>
                            </div>
                          ) : (
                            // Generic for other modules
                            <div className="mt-4">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '1rem'
                              }}>Featured Learning Video</h5>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.9rem',
                                marginTop: '0.75rem'
                              }}>
                                Explore key leadership concepts and frameworks in this module.
                              </p>
                            </div>
                          )}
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
                          }}>{module.id === '1.1' ? 'Phase 1: WHY - Discovering Your Purpose' : module.id === '1.2' ? 'Phase 1: Story of Self - Your Leadership Journey' : module.id === '1.3' ? 'Phase 1: Understanding Complexity - The Cynefin Domains' : module.id === '1.4' ? 'Phase 1: Embracing Specific Purpose' : module.id === '1.6' ? 'Phase 1: Heuristics & Cognitive Distortions' : 'Phase 1: Sensing - Understanding the Current State'}</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                {module.id === '1.1' ? 'Discover your personal and organizational WHY - the purpose, cause, or belief that drives everything you do.' :
                                 module.id === '1.2' ? 'Craft your Story of Self - the narrative of why you were called to leadership, rooted in your values and experiences.' :
                                 module.id === '1.3' ? 'Master the Cynefin Framework to identify whether your challenges are simple, complicated, complex, or chaotic - and respond appropriately.' :
                                 module.id === '1.4' ? 'Learn to create specific, disputable purposes for your gatherings that transform routine meetings into meaningful experiences.' :
                                 module.id === '1.6' ? 'Understand how cognitive shortcuts (heuristics) and thinking errors (distortions) create and maintain bias in decision-making.' :
                                 'Assess and understand the current state of your organization and leadership context.'}
                              </p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.1' ? 'The Science of Purpose' : module.id === '1.2' ? 'The Power of Narrative' : module.id === '1.3' ? 'The Five Domains of Cynefin' : module.id === '1.4' ? 'The Power of Specific Purpose' : module.id === '1.6' ? 'Heuristics → Bias' : 'Key Concepts'}
                              </h5>
                              {module.id === '1.1' ? (
                                // Simon Sinek content for Module 1.1
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Great leaders don't start with WHAT they do - they start with WHY (Sinek, 2009). This isn't just philosophy; it's biology. The human brain is literally wired to respond to purpose. Your limbic brain, which controls feelings and decision-making, doesn't understand language - it responds to beliefs and emotions. This is why we say "it just feels right" when something aligns with our values.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🎯 The Apple Difference</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      While Dell sells WHAT they make ("We make great computers"), Apple starts with WHY ("We believe in challenging the status quo and thinking differently"). This fundamental difference explains why people camp outside Apple stores but view Dell as just another computer company. Your WHY creates loyal followers, not just customers (Sinek, 2009, pp. 41-44).
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "People don't buy what you do; they buy why you do it. And what you do simply proves what you believe" (Sinek, 2009, p. 41). When you lead with WHY, you attract those who believe what you believe - creating movements, not just transactions.
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Sinek, S. (2009). <em>Start with why: How great leaders inspire everyone to take action</em>. Portfolio.</p>
                                  </div>
                                </>
                              ) : module.id === '1.2' ? (
                                // Marshall Ganz content for Module 1.2
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Marshall Ganz teaches that public narrative is the art of translating values into action through stories. Stories not only teach us how to act—they inspire us to act. Through narrative, we can communicate our values, create shared identity, and move people to action.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>📖 The Three Stories Framework</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>Story of Self:</strong> Why you were called to what you do<br/>
                                      <strong>Story of Us:</strong> What your community, organization, or team has been called to<br/>
                                      <strong>Story of Now:</strong> The urgent challenge requiring action now
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "Stories are how we learn to make choices. They teach us how to live our values. Public narrative is how we communicate our values through stories to motivate others to join us in action."
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Ganz, M. (2011). <em>Public Narrative, Collective Action, and Power</em>. Harvard Kennedy School.</p>
                                  </div>
                                </>
                              ) : module.id === '1.3' ? (
                                // Dave Snowden's Cynefin Framework for Module 1.3
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Dave Snowden's Cynefin Framework revolutionizes decision-making by recognizing that different problems require fundamentally different approaches. Not all problems are created equal - some have clear solutions, others require expertise, and some demand experimentation in the face of uncertainty.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🧭 The Five Domains</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>Simple/Clear:</strong> Best practices exist - sense, categorize, respond<br/>
                                      <strong>Complicated:</strong> Good practices require expertise - sense, analyze, respond<br/>
                                      <strong>Complex:</strong> Emergent practices through experimentation - probe, sense, respond<br/>
                                      <strong>Chaotic:</strong> Crisis requires action - act, sense, respond<br/>
                                      <strong>Disorder:</strong> Unclear which domain applies - gather more information
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "In the complex domain, the right answer emerges from experimentation and the pattern can only be perceived in retrospect. This is where most of educational leadership operates" (Snowden & Boone, 2007).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Snowden, D. F., & Boone, M. E. (2007). <em>A Leader's Framework for Decision Making</em>. Harvard Business Review, 85(11), 68-76.</p>
                                  </div>
                                </>
                              ) : module.id === '1.4' ? (
                                // Priya Parker content for Module 1.4
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Priya Parker reveals that most gatherings fail because they lack a specific, disputable purpose. "Category is not purpose," she emphasizes. A faculty meeting, parent conference, or team huddle - these are categories. Purpose is the specific need your gathering addresses in the world.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🎯 Specific & Disputable Purpose</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Instead of: "Weekly staff meeting to share updates"<br/>
                                      Try: "To collectively identify barriers preventing student success and commit to removing them"<br/><br/>
                                      A disputable purpose means some might disagree - that's good! It creates energy and focus that generic purposes never achieve.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "The more specific and unique your purpose, the more your gathering will be able to create a moment that matters" (Parker, 2018).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Parker, P. (2018). <em>The Art of Gathering: How We Meet and Why It Matters</em>. Riverhead Books.</p>
                                  </div>
                                </>
                              ) : module.id === '1.5' ? (
                                // Value Network Analysis content for Module 1.5
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Verna Allee's Value Network Analysis reveals the invisible exchanges that actually run your organization. Beyond org charts and reporting lines, value flows through networks of trust, information, influence, and care - the intangible assets that determine whether initiatives succeed or fail.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🔄 Mapping Value Exchanges</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>Tangible:</strong> Budgets, resources, reports, formal communications<br/>
                                      <strong>Intangible:</strong> Trust, knowledge, influence, mentoring, emotional support<br/><br/>
                                      The most critical flows - who trusts whom, where knowledge actually travels, how influence operates - never appear on any org chart yet determine organizational success.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "Value networks make visible the hidden patterns of exchange that create or destroy value in organizations" (Allee, 2008).
                                  </p>
                                  
                                  {/* Verna Allee Video */}
                                  <div className="mt-4 mb-4">
                                    <h6 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.75rem' }}>
                                      Watch: Verna Allee Explains Value Networks
                                    </h6>
                                    <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                                      <iframe
                                        src="https://www.youtube.com/embed/-PMUvbBtpAY"
                                        title="Verna Allee: Value Networks Explained"
                                        className="w-full h-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                      />
                                    </div>
                                    <p style={{ 
                                      fontFamily: 'serif',
                                      color: '#8B4513',
                                      fontSize: '0.85rem',
                                      fontStyle: 'italic',
                                      marginTop: '0.5rem'
                                    }}>
                                      Watch Verna Allee explain how to map tangible and intangible value flows to reveal 
                                      your organization's hidden operating system.
                                    </p>
                                  </div>
                                  
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Allee, V. (2008). <em>Value Network Analysis and Value Conversion of Tangible and Intangible Assets</em>. Journal of Intellectual Capital, 9(1), 5-24.</p>
                                  </div>
                                </>
                              ) : module.id === '1.6' ? (
                                // Bias Interruption content for Module 1.6 Phase 1
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Your brain uses heuristics (mental shortcuts) to make 35,000 daily decisions efficiently. But these shortcuts—representativeness (stereotyping), availability (overweighting recent examples), and anchoring (first impressions)—predictably skew judgment and create systematic biases.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🧠 CBT Thinking Traps</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>Mind-reading:</strong> "I know what they're thinking"<br/>
                                      <strong>Catastrophizing:</strong> "This will be a disaster"<br/>
                                      <strong>Overgeneralizing:</strong> "They always do this"<br/>
                                      <strong>Filtering:</strong> Focusing only on negative aspects<br/><br/>
                                      These aren't just errors—they're bias accelerators. Name them to tame them.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "Consider the opposite" is a classic debiasing move—ask "What evidence would convince me I'm wrong?" This single question measurably reduces judgment errors.
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Kahneman, D. (2011). <em>Thinking, Fast and Slow</em>. Farrar, Straus and Giroux.</p>
                                    <p>Beck, J. S. (2011). <em>Cognitive Behavior Therapy: Basics and Beyond</em>. Guilford Press.</p>
                                  </div>
                                </>
                              ) : (
                                // Generic content for other modules
                                <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                  This phase explores foundational concepts that shape effective leadership and organizational transformation.
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.1' ? 'Core Activity: Discovering Your WHY' : 
                                 module.id === '1.2' ? 'Core Activity: Crafting Your Story of Self' : 
                                 module.id === '1.3' ? 'Core Activity: Mapping Challenges to Cynefin Domains' : 
                                 module.id === '1.4' ? 'Core Activity: Creating Specific Purpose' :
                                 module.id === '1.5' ? 'Core Activity: Mapping Your Value Network' :
                                 module.id === '1.6' ? 'Core Activity: Thought Record Exercise' :
                                 'Core Activity'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.1' ? 'In collaboration with your team, explore these questions to uncover your shared purpose:' :
                                 module.id === '1.2' ? 'Develop your Story of Self using Marshall Ganz\'s framework. Focus on choice points that shaped your values:' :
                                 module.id === '1.3' ? 'Apply the Cynefin Framework to categorize your current challenges and develop appropriate response strategies:' :
                                 module.id === '1.4' ? 'Transform a routine gathering by creating a specific, disputable purpose using Priya Parker\'s framework:' :
                                 module.id === '1.5' ? 'Begin mapping the actual value exchanges in your organization using Verna Allee\'s framework:' :
                                 module.id === '1.6' ? 'Use this CBT thought record to capture and challenge biased thinking patterns:' :
                                 'Explore these reflective questions with your team:'}
                              </p>
                              <div className="space-y-3">
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.1' ? '1. What gets you out of bed every morning?' :
                                     module.id === '1.2' ? '1. What life experience first called you to leadership?' :
                                     module.id === '1.3' ? '1. Identify a Simple/Clear challenge (best practices apply):' :
                                     module.id === '1.4' ? '1. Choose a routine gathering that needs transformation:' :
                                     module.id === '1.5' ? '1. Map tangible exchanges in your organization:' :
                                     module.id === '1.6' ? '1. Capture a "hot thought" - a quick judgment about a person or situation:' :
                                     '1. What is your current leadership context?'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe a simple challenge with clear best practices..." : module.id === '1.4' ? "Name a recurring gathering your team wants to transform..." : module.id === '1.5' ? "List formal exchanges: budgets, reports, resources, official communications..." : module.id === '1.6' ? "Example: 'They're not engaged in meetings' or 'This student is always disruptive'..." : "Share your team's morning motivations...") : (module.id === '1.3' ? "Describe a simple challenge..." : module.id === '1.4' ? "Name a gathering to transform..." : module.id === '1.5' ? "List tangible exchanges..." : module.id === '1.6' ? "Example: 'They're not engaged'..." : "What motivates you each morning...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['why-morning'] || ''}
                                    onChange={(e) => handleTeamContributionChange('why-morning', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.1' ? '2. What impact do you want to have on the world?' :
                                     module.id === '1.2' ? '2. What values emerged from that experience?' :
                                     module.id === '1.3' ? '2. What best practice applies to this situation?' :
                                     module.id === '1.4' ? '2. What is the specific need this gathering should address?' :
                                     module.id === '1.5' ? '2. Map intangible exchanges that actually drive work:' :
                                     module.id === '1.6' ? '2. Identify the cognitive distortion (mind-reading, catastrophizing, overgeneralizing):' :
                                     '2. What challenges are you facing?'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Explain the best practice for this situation..." : module.id === '1.4' ? "What specific need will your gathering address..." : module.id === '1.5' ? "List flows of trust, knowledge, influence, mentoring, emotional support..." : module.id === '1.6' ? "Name the thinking trap: Is this mind-reading? Catastrophizing? Overgeneralizing?" : "Describe your team's desired impact...") : (module.id === '1.3' ? "Explain the best practice..." : module.id === '1.4' ? "What need will it address..." : module.id === '1.5' ? "Map intangible value flows..." : module.id === '1.6' ? "Name the thinking trap..." : "What impact do you want to create...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['why-impact'] || ''}
                                    onChange={(e) => handleTeamContributionChange('why-impact', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.1' ? '3. What do you believe that others might not?' :
                                     module.id === '1.2' ? '3. How do those values guide your leadership today?' :
                                     module.id === '1.3' ? '3. How can you implement this best practice effectively?' :
                                     module.id === '1.4' ? '3. Write a disputable purpose statement (some might disagree):' :
                                     module.id === '1.5' ? '3. Circle flows that never appear on the org chart:' :
                                     module.id === '1.6' ? '3. Apply "Consider the Opposite" - What evidence would convince you you\'re wrong?' :
                                     '3. What opportunities do you see?'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "How will your team implement this best practice..." : module.id === '1.4' ? "Create a bold purpose that some might challenge..." : module.id === '1.5' ? "Identify hidden value exchanges that determine actual success or failure..." : module.id === '1.6' ? "List evidence that would change your mind about this judgment..." : "Share your team's unique beliefs...") : (module.id === '1.3' ? "How will you implement this..." : module.id === '1.4' ? "Create a bold purpose..." : module.id === '1.5' ? "Circle hidden value flows..." : module.id === '1.6' ? "What evidence would change your mind..." : "What unique beliefs do you hold...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['why-beliefs'] || ''}
                                    onChange={(e) => handleTeamContributionChange('why-beliefs', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                              </div>
                              {selectedTeam && (
                                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                  Team data saves automatically • All team members can see and edit
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.1' ? 'Collaborative Exercise: WHY Stories' : 
                                 module.id === '1.2' ? 'Collaborative Exercise: Shared Values' : 
                                 module.id === '1.5' ? 'Collaborative Exercise: Value Network Discovery' : 
                                 module.id === '1.3' ? 'Collaborative Exercise: Domain Classification' : 
                                 module.id === '1.4' ? 'Collaborative Exercise: Gathering Purpose Workshop' :
                                 'Collaborative Exercise'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.1' ? 'Share a story from your life that illustrates your WHY. Listen to your team members\' stories and identify common themes.' :
                                 module.id === '1.2' ? 'Share stories of when you felt most connected to your community. What values and experiences bind you together?' :
                                 module.id === '1.3' ? 'As a team, classify 5 current challenges into Cynefin domains. Discuss which domain each belongs to and why.' :
                                 module.id === '1.4' ? 'Work with your team to transform the purpose of your next gathering. Move from category ("staff meeting") to specific purpose ("to build trust and vulnerability in our team").' :
                                 'Work together to identify key insights and learnings from this phase.'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "List and classify your team's challenges by Cynefin domain..." : module.id === '1.4' ? "Work together to craft a specific, disputable purpose for your next gathering..." : "Share your team's WHY stories and common themes...") : (module.id === '1.3' ? "List and classify challenges..." : module.id === '1.4' ? "Draft your gathering's specific purpose..." : "Write your WHY story here...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['why-stories'] || ''}
                                onChange={(e) => handleTeamContributionChange('why-stories', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? '"In the Simple domain, best practices are clear and proven. The key is recognizing when a situation truly is simple versus when it appears simple but hides complexity."' : 
                                 module.id === '1.4' ? '"A gathering\'s purpose should be specific and disputable. If everyone agrees, your purpose is probably too broad. What bold purpose will transform your next gathering?"' :
                                 '"Great leaders don\'t talk about what they do or how they do it. They talk about WHY they do it. How can your WHY inspire others to action?"'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? "Share your team's reflection on this question..." : "Write your reflection here..."}
                                className="w-full p-3 rounded-lg"
                                rows={3}
                                value={teamContributions['why-reflection'] || ''}
                                onChange={(e) => handleTeamContributionChange('why-reflection', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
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
                          }}>{module.id === '1.1' ? 'Phase 2: HOW - Building Your Process' : module.id === '1.2' ? 'Phase 2: Story of Us - Building Community' : module.id === '1.3' ? 'Phase 2: Complicated Domain - Good Practices Through Expertise' : module.id === '1.4' ? 'Phase 2: Generous Authority - Leading with Care' : module.id === '1.6' ? 'Phase 2: Neuroscience of Bias' : 'Phase 2: Tracking - Monitoring Progress'}</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                {module.id === '1.1' ? 'Define HOW you bring your WHY to life - the specific actions, values, and principles that guide your behavior.' :
                                 module.id === '1.2' ? 'Build your Story of Us - the narrative that creates shared identity and collective purpose within your community.' :
                                 module.id === '1.3' ? 'Master the Complicated domain where good practices exist but require expertise. Learn to sense, analyze, and respond using expert knowledge.' :
                                 module.id === '1.4' ? 'Exercise generous authority by creating and protecting the conditions for transformation. Learn to lead with both power and care.' :
                                 module.id === '1.6' ? 'Understand how bias operates at the neural level. Learn why awareness alone fails and how to design systems that work with, not against, your brain\'s architecture.' :
                                 'Monitor and track your progress, adjusting strategies based on data and feedback.'}
                              </p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Understanding the Complicated Domain' : module.id === '1.4' ? 'The Power of Generous Authority' : module.id === '1.6' ? 'How Bias Works in Your Brain' : 'From Purpose to Practice'}
                              </h5>
                              {module.id === '1.4' ? (
                                // Priya Parker content for Module 1.4 Phase 2
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Generous authority means taking responsibility for your gathering while serving its purpose and participants. You're not a passive facilitator; you're an active host who creates and protects the conditions needed for transformation. This requires both power and care - making bold choices while remaining deeply attuned to your guests' needs.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>👑 Elements of Generous Authority</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>Protect:</strong> Shield the gathering from distractions and disruptions<br/>
                                      <strong>Equalize:</strong> Temporarily dissolve hierarchies that don't serve the purpose<br/>
                                      <strong>Connect:</strong> Create moments for authentic human connection<br/>
                                      <strong>Challenge:</strong> Push participants beyond their comfort zones when needed
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "A gathering is a social contract. The host creates it and the guests accept it. Your job is to be generous with that authority" (Parker, 2018).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Parker, P. (2018). <em>The Art of Gathering: How We Meet and Why It Matters</em>. Riverhead Books.</p>
                                  </div>
                                </>
                              ) : module.id === '1.3' ? (
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    In the Complicated domain, problems may have multiple right answers, but expertise is required to find them. This is the realm of good practices rather than best practices. Here, you "sense, analyze, and respond" - gathering data, consulting experts, and applying sophisticated analysis before acting (Snowden & Boone, 2007).
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🔧 Example: Implementing a New Curriculum</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Adopting a new math curriculum is complicated but knowable. You need curriculum experts, teacher training specialists, and assessment designers. Multiple good approaches exist - Singapore Math, Common Core, Montessori. The key is matching the right expertise to your specific context and constraints.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "In the complicated context, at least one right answer exists. Here, expertise matters most. Create panels of experts and listen to their advice" (Snowden & Boone, 2007).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Snowden, D. F., & Boone, M. E. (2007). <em>A Leader's Framework for Decision Making</em>. Harvard Business Review.</p>
                                  </div>
                                </>
                              ) : module.id === '1.6' ? (
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    When you encounter someone from a stereotyped group, your amygdala fires within milliseconds—before conscious thought. This triggers a cascade: stress hormones release, prefrontal cortex (rational thinking) goes offline, and snap judgments emerge. Dr. Jennifer Eberhardt's fMRI studies show this happens even in people who consciously reject prejudice.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🧬 The Neural Pathway</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>1. Amygdala:</strong> Threat detection, emotional response (50ms)<br/>
                                      <strong>2. ACC:</strong> Conflict detection "Something's different" (200ms)<br/>
                                      <strong>3. Prefrontal cortex:</strong> Control attempt "Don't be biased" (500ms)<br/><br/>
                                      The damage is done before step 3. That's why "just be aware" fails.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "The good news: We can interrupt bias at the system level, not the neural level. Change the context, change the response" (Eberhardt, 2019).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Eberhardt, J. L. (2019). <em>Biased: Uncovering the Hidden Prejudice That Shapes What We See, Think, and Do</em>. Viking.</p>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Your HOW is the bridge between your beliefs and your actions (Sinek, 2009). It's the set of guiding principles that bring your WHY to life. While many organizations share similar WHYs (to serve customers, to make a difference), it's HOW they do it that sets them apart. Your HOWs are your values in action - the specific behaviors that make your purpose tangible.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>✈️ The Southwest Way</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Southwest Airlines' WHY is to democratize air travel (Gittell, 2003). Their HOW? They operate with warrior spirit, servant's heart, and fun-loving attitude. Every decision - from no assigned seating to flight attendants who sing safety instructions - flows from these principles. They don't just fly planes; they embody their values at 30,000 feet.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "Your HOWs are not aspirational values posted on a wall. They are the lived behaviors that everyone can observe" (Sinek, 2009, p. 65). When your team knows HOW to act, they don't need constant supervision - they have principles to guide them.
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Gittell, J. H. (2003). <em>The Southwest Airlines way</em>. McGraw-Hill.</p>
                                    <p>Sinek, S. (2009). <em>Start with why: How great leaders inspire everyone to take action</em>. Portfolio.</p>
                                  </div>
                                </>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Core Activity: Analyzing Complicated Challenges' : module.id === '1.4' ? 'Core Activity: Exercising Generous Authority' : 'Core Activity: Defining Your HOW - Guiding Principles'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Identify complicated challenges in your organization that require expert analysis:' : module.id === '1.4' ? 'Design how you will exercise generous authority in your gathering:' : 'With your team, identify the key principles and values that guide HOW you achieve your WHY:'}
                              </p>
                              <div className="space-y-3">
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Challenge requiring expertise:' : module.id === '1.4' ? 'Protection boundaries you will set:' : module.id === '1.6' ? 'Identify your bias triggers (what activates your amygdala?):' : 'Our Top 3 Guiding Principles:'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe the complicated challenge requiring expert analysis..." : module.id === '1.4' ? "What will you protect this gathering from? (e.g., devices, outside agendas, old patterns)" : module.id === '1.6' ? "List situations that trigger fast thinking: unfamiliar accents, appearance differences, time pressure..." : "List your team's 3 core principles (e.g., 'We always put people first', 'We embrace transparency', 'We innovate with purpose')...") : (module.id === '1.3' ? "Describe the complicated challenge..." : module.id === '1.4' ? "What boundaries will you set?" : module.id === '1.6' ? "What triggers your fast thinking?" : "List your 3 core principles...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={4}
                                    value={teamContributions['how-principles'] || ''}
                                    onChange={(e) => handleTeamContributionChange('how-principles', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Experts needed for this challenge:' : module.id === '1.4' ? 'How will you equalize the space?' : module.id === '1.6' ? 'Map the neural hijack (what happens in your brain):' : 'Our Decision-Making Framework:'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "List the experts or expertise needed to analyze this challenge..." : module.id === '1.4' ? "How will you temporarily dissolve hierarchies that don't serve the gathering's purpose?" : module.id === '1.6' ? "Describe the cascade: emotional reaction, lost focus, snap judgment, regret..." : "Describe how your team makes decisions aligned with your WHY...") : (module.id === '1.3' ? "List the experts needed..." : module.id === '1.4' ? "How will you equalize the space?" : module.id === '1.6' ? "Map your neural hijack..." : "How do you make decisions that align with your WHY...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['how-decisions'] || ''}
                                    onChange={(e) => handleTeamContributionChange('how-decisions', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                              </div>
                              {selectedTeam && (
                                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                  Team data saves automatically • All team members can see and edit
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.3' ? 'Collaborative Exercise: Expert Analysis' : module.id === '1.4' ? 'Collaborative Exercise: Authority Scenarios' : module.id === '1.6' ? 'Collaborative Exercise: Neural Pattern Recognition' : 'Collaborative Exercise: Values in Action'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Share examples of complicated problems you\'ve solved using expert knowledge. What expertise was crucial?' : module.id === '1.4' ? 'Practice scenarios where you must exercise generous authority. How would you handle disruptions while maintaining care?' : module.id === '1.6' ? 'In pairs, share a recent "amygdala hijack" moment. Partner identifies the neural sequence and suggests a circuit breaker.' : 'Share specific examples of when you\'ve lived these principles. Discuss challenges and successes.'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Share your team's examples of solving complicated problems with expertise..." : module.id === '1.4' ? "Share scenarios where your team needs to exercise generous authority..." : "Document your team's examples of living your principles...") : (module.id === '1.3' ? "Share examples of expert problem-solving..." : module.id === '1.4' ? "Practice exercising generous authority..." : "Share examples of living your principles...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['how-examples'] || ''}
                                onChange={(e) => handleTeamContributionChange('how-examples', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? '"Good practice is only appropriate in complicated contexts. In complex contexts, good practice can prevent you from seeing emergent opportunities. How do you balance expertise with openness to emergence?"' : module.id === '1.4' ? '"The host creates the social contract and the guests accept it. How can you exercise authority in service of transformation rather than control?"' : module.id === '1.6' ? '"The brain that does the discriminating is not the same brain that controls the discriminating. How does understanding this neuroscience change your approach to bias interruption?"' : '"Your HOWs are your values or principles that guide HOW to bring your cause to life. How do your HOWs differentiate you from others with a similar WHY?"'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Reflect on balancing expertise with emergence in your team's context..." : "Share your team's reflection on this question...") : (module.id === '1.3' ? "Reflect on balancing expertise with emergence..." : "Write your reflection here...")}
                                className="w-full p-3 rounded-lg"
                                rows={3}
                                value={teamContributions['how-reflection'] || ''}
                                onChange={(e) => handleTeamContributionChange('how-reflection', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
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
                          }}>{module.id === '1.1' ? 'Phase 3: WHAT - Creating Your Impact' : module.id === '1.2' ? 'Phase 3: Story of Now - Urgent Call to Action' : module.id === '1.3' ? 'Phase 3: Complex Domain - Emergent Practices' : module.id === '1.4' ? 'Phase 3: Never Start with Logistics' : module.id === '1.6' ? 'Phase 3: Systematic Protocols' : 'Phase 3: Aligning - Creating Coherence'}</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                {module.id === '1.1' ? 'Identify WHAT you do - the tangible products, services, and results that prove your WHY.' :
                                 module.id === '1.2' ? 'Craft your Story of Now - the urgent challenge that requires immediate collective action.' :
                                 module.id === '1.3' ? 'Navigate the Complex domain where cause and effect can only be understood in retrospect. Learn to probe, sense, and respond through safe-to-fail experiments.' :
                                 module.id === '1.4' ? 'Move beyond logistics to craft meaningful invitations and entrances that prime transformation from the first moment.' :
                                 module.id === '1.6' ? 'Design systematic protocols that interrupt bias at decision points. Build structures that prevent bias from influencing outcomes in hiring, discipline, and resource allocation.' :
                                 'Create alignment between values, actions, and outcomes across your organization.'}
                              </p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              {module.id === '1.1' ? (
                                // Simon Sinek content for Module 1.1
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>The Proof is in the WHAT</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Your WHAT is the tangible proof of your WHY (Sinek, 2009). It's not just what you produce - it's how every product, service, and interaction demonstrates your deeper purpose. When WHAT you do consistently proves WHY you do it, you build unshakeable trust.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🏔️ Patagonia's Living Proof</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Patagonia's WHY is to save our home planet. Every WHAT proves it: They repair old gear instead of pushing new sales. They sue the government to protect public lands. Customers don't just buy jackets; they join a movement.
                                    </p>
                                  </div>
                                </>
                              ) : module.id === '1.2' ? (
                                // Marshall Ganz content for Module 1.2
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Creating Urgency Through Story</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    The Story of Now articulates the urgent challenge we face, the hope that we can meet it, and the choice we must make to act. It transforms values into action by presenting a clear call that demands immediate response.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🔥 The Moment of Choice</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Every successful movement creates a moment of urgency where the audience must choose: Will you act now, or let this moment pass? The Story of Now makes the stakes clear and the path forward tangible.
                                    </p>
                                  </div>
                                </>
                              ) : module.id === '1.4' ? (
                                // Priya Parker content for Module 1.4 Phase 3
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>The Power of the Invitation</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Most gatherings start with logistics: when, where, what to bring. But logistics don't transform people. Your invitation should prime your guests for the unique experience ahead. It begins shaping their expectations and preparing them for transformation before they even arrive.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>💌 The 15 Toasts Dinner</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Instead of "Join us for dinner at 7pm," one host wrote: "We're gathering to make 15 toasts to what we're leaving behind. Bring a story of something you're ready to release." The invitation itself began the transformation process weeks before the gathering.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "The invitation is not the logistics. The invitation is a glimpse of the transformation" (Parker, 2018).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Parker, P. (2018). <em>The Art of Gathering: How We Meet and Why It Matters</em>. Riverhead Books.</p>
                                  </div>
                                </>
                              ) : module.id === '1.6' ? (
                                // Bias Interruption Protocols for Module 1.6 Phase 3
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Joan C. Williams' Bias Interrupters</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Stop trying to change hearts and minds—change systems. Joan C. Williams' research shows that simple "tweaks" to existing processes can dramatically reduce bias without requiring anyone to admit they're biased. These protocols work because they interrupt bias at the decision point, not the belief level.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>📋 Three Core Protocol Areas</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>1. Hiring:</strong> Structured interviews, diverse panels, "flip it to test it"<br/>
                                      <strong>2. Performance:</strong> Clear criteria before evaluation, calibration meetings<br/>
                                      <strong>3. Assignments:</strong> Track who gets stretch opportunities, rotate glamour work<br/><br/>
                                      Each protocol includes metrics to measure if bias decreased.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "The goal isn't to eliminate bias—it's to interrupt its expression at critical decision points" (Williams, 2021).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Williams, J. C. (2021). <em>Bias Interrupted: Creating Inclusion for Real and for Good</em>. Harvard Business Review Press.</p>
                                  </div>
                                </>
                              ) : (
                                // Generic content for other modules
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Key Concepts</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    This phase focuses on creating alignment and coherence across all aspects of your leadership practice.
                                  </p>
                                </>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Core Activity: Safe-to-Fail Experiments' : module.id === '1.4' ? 'Core Activity: Crafting Transformative Invitations' : module.id === '1.6' ? 'Core Activity: Design Your Bias Interrupters' : 'Core Activity: Defining Your WHAT - Tangible Impact'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Design safe-to-fail experiments to navigate complex challenges:' : module.id === '1.4' ? 'Move beyond logistics to create invitations that prime transformation:' : module.id === '1.6' ? 'Create specific protocols for your three highest-risk bias areas:' : 'Collaborate to identify the concrete results and offerings that demonstrate your WHY and HOW:'}
                              </p>
                              <div className="space-y-3">
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Complex challenge to explore:' : module.id === '1.4' ? 'What experience do you want to create?' : module.id === '1.6' ? '1. Hiring/Staffing Protocol:' : 'Our Products/Services (WHAT we offer):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe the complex challenge your team wants to explore..." : module.id === '1.4' ? "Describe the transformation you want participants to experience..." : module.id === '1.6' ? "Design: Resume redaction? Structured interviews? Diverse panels? 'Flip it to test it'?" : "List your team's tangible offerings that embody your WHY...") : (module.id === '1.3' ? "Describe a complex challenge..." : module.id === '1.4' ? "What transformation will occur?" : module.id === '1.6' ? "Design your hiring protocol..." : "List your tangible offerings...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['what-offerings'] || ''}
                                    onChange={(e) => handleTeamContributionChange('what-offerings', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Experiment design (probe first):' : module.id === '1.4' ? 'Your invitation message (not logistics):' : module.id === '1.6' ? '2. Student Discipline Protocol:' : 'Our Measurable Results (Proof of our WHY):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Design a safe-to-fail experiment to probe this complex challenge..." : module.id === '1.4' ? "Write an invitation that reveals the transformation, not just the time and place..." : module.id === '1.6' ? "Design: Clear criteria before incidents? Review panels? Track patterns by demographics?" : "Describe measurable outcomes that prove your team is living its WHY...") : (module.id === '1.3' ? "Design a safe-to-fail experiment..." : module.id === '1.4' ? "Craft your transformative invitation..." : module.id === '1.6' ? "Design your discipline protocol..." : "Describe your measurable outcomes...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['what-results'] || ''}
                                    onChange={(e) => handleTeamContributionChange('what-results', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Patterns emerging from experiments:' : module.id === '1.4' ? 'How will you design the entrance?' : module.id === '1.6' ? '3. Resource Allocation Protocol:' : 'Our Success Stories (WHAT in action):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Identify patterns emerging from your team's experiments..." : module.id === '1.4' ? "How will you help participants cross the threshold into transformation?" : module.id === '1.6' ? "Design: Transparent criteria? Rotation systems? Track distribution patterns?" : "Share specific examples where your WHAT proved your WHY...") : (module.id === '1.3' ? "Identify emerging patterns..." : module.id === '1.4' ? "Design your entrance moment..." : module.id === '1.6' ? "Design your resource protocol..." : "Share your success stories...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['what-stories'] || ''}
                                    onChange={(e) => handleTeamContributionChange('what-stories', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                              </div>
                              {selectedTeam && (
                                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                  Team data saves automatically • All team members can see and edit
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.3' ? 'Collaborative Exercise: Pattern Recognition' : module.id === '1.4' ? 'Collaborative Exercise: Invitation Workshop' : module.id === '1.6' ? 'Collaborative Exercise: Protocol Testing' : 'Collaborative Exercise: Alignment Check'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'As a team, identify patterns emerging from your experiments in complex situations. What insights are emerging?' : module.id === '1.4' ? 'Practice crafting invitations for upcoming gatherings. Focus on the transformation, not the logistics.' : module.id === '1.6' ? 'Test your protocols with "Flip it to Test it": Would you make the same decision if demographics were reversed?' : 'As a team, evaluate: Does every WHAT clearly connect back to your WHY through your HOW?'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Document patterns your team has identified from complex experiments..." : module.id === '1.4' ? "Create transformative invitations for your team's gatherings..." : "Document how each WHAT connects to your WHY and HOW...") : (module.id === '1.3' ? "Document identified patterns..." : module.id === '1.4' ? "Craft transformative invitations..." : "Explain the connections...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['what-alignment'] || ''}
                                onChange={(e) => handleTeamContributionChange('what-alignment', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? '"In complex contexts, the relationship between cause and effect can only be perceived in retrospect. How comfortable are you with ambiguity and emergence?"' :
                                 module.id === '1.4' ? '"Your opening sets the depth of your gathering. Too shallow and you\'ll have a nice time with nothing to remember. Too deep and you\'ll scare people away. Where is your edge?"' :
                                 module.id === '1.6' ? '"Bias lives in the system, not just the soul. What would change if you stopped trying to fix people and started fixing processes?"' :
                                 '"WHAT you do serves as the proof of WHAT you believe. Everything you say and do must prove what you believe. A WHY is just a belief, HOWs are the actions you take to realize that belief, and WHATs are the results of those actions."'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? "Share your team's reflection on this question..." : "Write your reflection here..."}
                                className="w-full p-3 rounded-lg"
                                rows={3}
                                value={teamContributions['what-reflection'] || ''}
                                onChange={(e) => handleTeamContributionChange('what-reflection', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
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
                          }}>{module.id === '1.1' ? 'Phase 4: Integration - Living the Golden Circle' : module.id === '1.2' ? 'Phase 4: Integration - Weaving Your Complete Narrative' : module.id === '1.3' ? 'Phase 4: Chaotic Domain - Crisis Response' : module.id === '1.4' ? 'Phase 4: Creating Sacred Space' : module.id === '1.6' ? 'Phase 4: Implementation Intentions' : 'Phase 4: Restoring - Sustaining Your Leadership'}</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                {module.id === '1.1' ? 'Integrate WHY, HOW, and WHAT into a cohesive leadership framework that inspires authentic action.' :
                                 module.id === '1.2' ? 'Weave your Story of Self, Story of Us, and Story of Now into a compelling public narrative.' :
                                 module.id === '1.3' ? 'Master crisis leadership in the Chaotic domain. Learn to act first, then sense and respond to establish order and move toward complexity.' :
                                 module.id === '1.4' ? 'Design rituals and create sacred moments that deepen connection and meaning in your gatherings.' :
                                 module.id === '1.6' ? 'Create if-then plans that automatically trigger bias interruption. Build new neural pathways through deliberate practice and environmental design.' :
                                 'Build sustainable practices that restore and maintain your leadership energy.'}
                              </p>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              {module.id === '1.1' ? (
                                // Simon Sinek content for Module 1.1
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Living the Complete Golden Circle</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    True leadership emerges when WHY, HOW, and WHAT work in perfect harmony. Like a golden circle, each element reinforces the others, creating an unbreakable framework for decision-making and action.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>💡 Microsoft's Renaissance</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      When Satya Nadella became CEO, he rediscovered their WHY: "To empower every person and organization on the planet to achieve more." This clarity transformed HOW they operated and WHAT they built.
                                    </p>
                                  </div>
                                </>
                              ) : module.id === '1.2' ? (
                                // Marshall Ganz content for Module 1.2
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>The Complete Public Narrative</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    When Story of Self, Story of Us, and Story of Now work together, they create a powerful narrative arc that moves people from values to action. This complete narrative transforms individual purpose into collective power.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🌎 Movement Building</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      Great social movements succeed when leaders weave personal stories into collective identity and urgent action. From civil rights to climate action, narrative has been the catalyst for change.
                                    </p>
                                  </div>
                                </>
                              ) : module.id === '1.4' ? (
                                // Priya Parker content for Module 1.4 Phase 4
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Rituals That Transform</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Rituals create sacred moments within gatherings. They mark transitions, deepen meaning, and help participants embody the transformation. A ritual doesn't have to be religious - it's any symbolic act that creates meaning and marks importance.
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>🕯️ The Honoring Ceremony</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      At a farewell gathering, instead of speeches, each guest brought an object representing what the departing person gave them. The ritual of presenting these objects created deeper connection than any words could achieve.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "Rituals are the nuclear option for creating meaning. Use them sparingly but purposefully" (Parker, 2018).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Parker, P. (2018). <em>The Art of Gathering: How We Meet and Why It Matters</em>. Riverhead Books.</p>
                                  </div>
                                </>
                              ) : module.id === '1.6' ? (
                                // Implementation Intentions for Module 1.6 Phase 4
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>If-Then Planning for Automatic Bias Interruption</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Implementation intentions bypass conscious control by creating automatic responses. When you pre-decide "If X happens, then I will do Y," your brain executes the plan without deliberation. This works because it engages the basal ganglia (habit center) rather than the prefrontal cortex (conscious control).
                                  </p>
                                  <div className="p-3 rounded" style={{ backgroundColor: 'rgba(255, 248, 230, 0.7)', marginBottom: '1rem' }}>
                                    <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>⚡ Example If-Then Plans</p>
                                    <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                      <strong>IF</strong> reviewing resumes, <strong>THEN</strong> cover names first<br/>
                                      <strong>IF</strong> someone interrupts, <strong>THEN</strong> say "Let them finish"<br/>
                                      <strong>IF</strong> assigning work, <strong>THEN</strong> check distribution chart<br/>
                                      <strong>IF</strong> making assumptions, <strong>THEN</strong> ask "What evidence?"<br/><br/>
                                      Research shows 94% compliance with if-then plans vs 35% with goals alone.
                                    </p>
                                  </div>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '1rem' }}>
                                    "The beauty of if-then plans: They work even when you're tired, stressed, or distracted—exactly when bias is most likely" (Gollwitzer, 1999).
                                  </p>
                                  <div className="text-xs" style={{ color: '#8B4513', fontFamily: 'serif', borderTop: '1px solid rgba(139, 69, 19, 0.2)', paddingTop: '0.5rem' }}>
                                    <p style={{ fontWeight: 600 }}>References:</p>
                                    <p>Gollwitzer, P. M. (1999). <em>Implementation intentions: Strong effects of simple plans</em>. American Psychologist, 54(7), 493-503.</p>
                                  </div>
                                </>
                              ) : (
                                // Generic content for other modules
                                <>
                                  <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>Integration and Sustainability</h5>
                                  <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8', marginBottom: '1rem' }}>
                                    Effective leadership requires integrating learning into sustainable practices that can be maintained over time.
                                  </p>
                                </>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Core Activity: Crisis Response Protocol' : module.id === '1.4' ? 'Core Activity: Designing Meaningful Rituals' : module.id === '1.6' ? 'Core Activity: Create Your If-Then Plans' : 'Core Activity: Your Complete Golden Circle'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Develop your crisis response framework for chaotic situations:' : module.id === '1.4' ? 'Create rituals that deepen meaning and mark transformation:' : module.id === '1.6' ? 'Design specific if-then plans for your highest-risk bias situations:' : 'Synthesize your work into a complete Golden Circle statement:'}
                              </p>
                              <div className="space-y-3">
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Crisis situation identified:' : module.id === '1.4' ? 'What transition needs marking?' : module.id === '1.6' ? 'If-Then Plan #1 (Hiring/Recruitment):' : 'Our WHY Statement (one clear sentence):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe the crisis situation your team faces..." : module.id === '1.4' ? "What moment or transition in your gathering needs sacred attention?" : module.id === '1.6' ? "IF [specific situation], THEN I will [specific action]..." : "Write your team's complete WHY statement...") : (module.id === '1.3' ? "Describe the crisis situation..." : module.id === '1.4' ? "What needs marking?" : module.id === '1.6' ? "Create your if-then plan..." : "Write your WHY statement...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={2}
                                    value={teamContributions['integration-why'] || ''}
                                    onChange={(e) => handleTeamContributionChange('integration-why', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Immediate actions to establish order:' : module.id === '1.4' ? 'Your ritual design:' : module.id === '1.6' ? 'If-Then Plan #2 (Performance/Evaluation):' : 'Our HOW Principles (3-5 key principles):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "List immediate actions to establish order in the crisis..." : module.id === '1.4' ? "Describe the ritual that will mark this transition (actions, symbols, meaning)..." : module.id === '1.6' ? "IF [evaluation situation], THEN I will [specific action]..." : "List your team's HOW principles...") : (module.id === '1.3' ? "List immediate actions..." : module.id === '1.4' ? "Design your ritual..." : module.id === '1.6' ? "Create your if-then plan..." : "List your HOW principles...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['integration-how'] || ''}
                                    onChange={(e) => handleTeamContributionChange('integration-how', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Transition plan to move from chaos:' : module.id === '1.4' ? 'Meaning created:' : module.id === '1.6' ? 'If-Then Plan #3 (Meeting/Collaboration):' : 'Our WHAT Results (tangible proof):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe your team's plan to transition from chaos..." : module.id === '1.4' ? "What transformation will this ritual enable?" : module.id === '1.6' ? "IF [meeting situation], THEN I will [specific action]..." : "List your team's WHAT results...") : (module.id === '1.3' ? "Describe transition plan..." : module.id === '1.4' ? "Describe the meaning..." : module.id === '1.6' ? "Create your if-then plan..." : "List your WHAT results...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['integration-what'] || ''}
                                    onChange={(e) => handleTeamContributionChange('integration-what', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                              </div>
                              {selectedTeam && (
                                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                  Team data saves automatically • All team members can see and edit
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.3' ? 'Collaborative Exercise: Crisis Simulation' : module.id === '1.4' ? 'Collaborative Exercise: Ritual Practice' : module.id === '1.6' ? 'Collaborative Exercise: If-Then Accountability' : 'Collaborative Exercise: Consistency Check'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Practice crisis response with your team. How quickly can you establish order and stabilize the situation?' : module.id === '1.4' ? 'Practice your ritual with the team. Does it create the sacred space you intended?' : module.id === '1.6' ? 'Share if-then plans with your team for accountability. Support each other in implementation.' : 'Review with your team: Is there perfect alignment between all three levels? Where might there be gaps?'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Practice your team's crisis response protocols..." : "Document your team's consistency analysis and improvement areas...") : (module.id === '1.3' ? "Practice crisis response..." : "Analyze your consistency...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['integration-consistency'] || ''}
                                onChange={(e) => handleTeamContributionChange('integration-consistency', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? '"In chaotic situations, leaders must act decisively to establish order, then sense the situation before determining the appropriate response path."' :
                                 module.id === '1.4' ? '"Sacred moments don\'t have to be solemn. They are simply moments when we collectively agree that something matters."' :
                                 module.id === '1.6' ? '"The biggest predictor of success isn\'t awareness of bias—it\'s having automatic responses ready when bias appears. What will you do in the moment?"' :
                                 '"When WHY, HOW, and WHAT are in balance, authenticity happens. The Golden Circle provides a way to communicate that is in complete alignment with how individuals and organizations actually act."'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? "Share your team's reflection on this question..." : "Write your reflection here..."}
                                className="w-full p-3 rounded-lg"
                                rows={3}
                                value={teamContributions['integration-reflection'] || ''}
                                onChange={(e) => handleTeamContributionChange('integration-reflection', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "application" && (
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
                          }}>{module.id === '1.3' ? 'Phase 5: Applying Cynefin - Context-Aware Leadership' : module.id === '1.4' ? 'Phase 5: Transformative Gatherings' : module.id === '1.6' ? 'Phase 5: Measuring Success' : 'Phase 5: Application - Leading from Inside Out'}</h3>
                          
                          <div className="space-y-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Learning Objective</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6' }}>
                                {module.id === '1.3' ? 'Apply the complete Cynefin Framework to your educational leadership context, developing the ability to shift between domains as situations evolve.' :
                                 module.id === '1.4' ? 'Integrate all elements of transformative gathering to create meaningful experiences that change participants and achieve purpose.' :
                                 module.id === '1.6' ? 'Track progress and measure impact. Use data to identify remaining gaps and celebrate wins. Build momentum through visible change.' :
                                 'Apply the Golden Circle framework to real-world leadership challenges and inspire others through purpose-driven action.'}
                              </p>
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Required Reading</h5>
                              <ul style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                                {module.id === '1.3' ? (
                                  <>
                                    <li>Dave Snowden - "A Leader's Framework for Decision Making" (HBR Article)</li>
                                    <li>Article: "Managing Complexity with the Cynefin Framework"</li>
                                    <li>Case Study: Using Cynefin in School Crisis Management</li>
                                  </>
                                ) : module.id === '1.4' ? (
                                  <>
                                    <li>Priya Parker - "The Art of Gathering" (Chapters on Closing)</li>
                                    <li>Article: "How to Create Transformative Meetings"</li>
                                    <li>Case Study: Redesigning Staff Meetings for Deep Connection</li>
                                  </>
                                ) : module.id === '1.6' ? (
                                  <>
                                    <li>Article: "Measuring What Matters: Equity Metrics That Drive Change"</li>
                                    <li>Tool: Bias Interrupters Data Dashboard Template</li>
                                    <li>Case Study: Microsoft's Successful Bias Reduction Initiative</li>
                                  </>
                                ) : (
                                  <>
                                    <li>Simon Sinek - "Find Your Why" (Practical Guide)</li>
                                    <li>Article: "Inspiring Action Through WHY" - Communication Strategies</li>
                                    <li>Case Study: Starbucks' Howard Schultz - Leading with WHY</li>
                                  </>
                                )}
                              </ul>
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid #8B4513' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Core Activity: Cynefin Framework Application' : module.id === '1.4' ? 'Core Activity: Design Your Transformative Gathering' : module.id === '1.6' ? 'Core Activity: Impact Assessment' : 'Core Activity: Real-World Application'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'Apply the complete Cynefin Framework to analyze your leadership context:' : module.id === '1.4' ? 'Design a complete transformative gathering from start to finish:' : module.id === '1.6' ? 'Assess current state and plan measurement strategy:' : 'Design a real initiative or project using the Golden Circle framework:'}
                              </p>
                              <div className="space-y-3">
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Leadership context to analyze:' : module.id === '1.4' ? 'Gathering to transform:' : module.id === '1.6' ? 'Current baseline metrics:' : 'Our Initiative/Project Name:'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Describe your team's current leadership context..." : module.id === '1.4' ? "What gathering will you transform?" : module.id === '1.6' ? "What % diverse candidates? What % diverse hires? Distribution patterns?" : "Name your team's initiative...") : (module.id === '1.3' ? "Describe your leadership context..." : module.id === '1.4' ? "Name your gathering..." : module.id === '1.6' ? "List current metrics..." : "Name your initiative...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={2}
                                    value={teamContributions['application-name'] || ''}
                                    onChange={(e) => handleTeamContributionChange('application-name', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Simple/Clear challenges (best practices):' : module.id === '1.4' ? 'Specific disputable purpose:' : module.id === '1.6' ? 'Success metrics (30/60/90 day):' : 'WHY we\'re doing this (Purpose):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "List simple/clear challenges with known best practices..." : module.id === '1.4' ? "What specific transformation will occur?" : module.id === '1.6' ? "Define targets: What % improvement? By when?" : "Explain your team's WHY for this initiative...") : (module.id === '1.3' ? "List simple challenges..." : module.id === '1.4' ? "Define your purpose..." : module.id === '1.6' ? "Set targets..." : "Explain your WHY...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['application-why'] || ''}
                                    onChange={(e) => handleTeamContributionChange('application-why', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Complicated challenges (expert analysis needed):' : module.id === '1.4' ? 'Complete gathering design:' : module.id === '1.6' ? 'Measurement plan:' : 'HOW we\'ll achieve it (Process):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "List complicated challenges requiring expert analysis..." : module.id === '1.4' ? "Opening, middle, closing rituals..." : module.id === '1.6' ? "How will you track? Weekly audits? Monthly reviews?" : "Describe your team's HOW approach...") : (module.id === '1.3' ? "List complicated challenges..." : module.id === '1.4' ? "Design your gathering..." : module.id === '1.6' ? "Plan measurement..." : "Describe your HOW...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['application-how'] || ''}
                                    onChange={(e) => handleTeamContributionChange('application-how', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                                <div>
                                  <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, marginBottom: '0.5rem' }}>
                                    {module.id === '1.3' ? 'Complex/Chaotic challenges (emerging patterns):' : module.id === '1.4' ? 'Expected transformation:' : module.id === '1.6' ? 'Celebration milestones:' : 'WHAT we\'ll deliver (Results):'}
                                  </p>
                                  <textarea 
                                    placeholder={selectedTeam ? (module.id === '1.3' ? "Identify complex/chaotic challenges with emerging patterns..." : module.id === '1.4' ? "How will participants be different?" : module.id === '1.6' ? "What wins will you celebrate? How?" : "List your team's deliverables...") : (module.id === '1.3' ? "Identify complex/chaotic challenges..." : module.id === '1.4' ? "Define transformation..." : module.id === '1.6' ? "Plan celebrations..." : "List your deliverables...")}
                                    className="w-full p-3 rounded-lg"
                                    rows={3}
                                    value={teamContributions['application-what'] || ''}
                                    onChange={(e) => handleTeamContributionChange('application-what', e.target.value)}
                                    style={{
                                      backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                      border: '1px solid rgba(139, 69, 19, 0.3)',
                                      color: '#5D2E0F',
                                      fontFamily: 'serif',
                                      resize: 'vertical'
                                    }}
                                  />
                                </div>
                              </div>
                              {selectedTeam && (
                                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                  Team data saves automatically • All team members can see and edit
                                </p>
                              )}
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.3' ? 'Collaborative Exercise: Domain Assessment' : module.id === '1.4' ? 'Collaborative Exercise: Gathering Practice' : module.id === '1.6' ? 'Collaborative Exercise: Data Review' : 'Collaborative Exercise: Elevator Pitch'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'With your team, assess which Cynefin domains your current challenges fall into and discuss appropriate response strategies.' : module.id === '1.4' ? 'Run your gathering with your team. Test every element from opening to close.' : module.id === '1.6' ? 'Review baseline data together. Identify biggest gaps and quick wins.' : 'Create an elevator pitch for your initiative that starts with WHY. Practice with your team and refine based on feedback.'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Document your team's domain assessment and response strategies..." : "Write your team's elevator pitch starting with WHY...") : (module.id === '1.3' ? "Document your domain assessment..." : "Write your elevator pitch...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['application-pitch'] || ''}
                                onChange={(e) => handleTeamContributionChange('application-pitch', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                                {module.id === '1.3' ? 'Final Challenge: Context-Aware Leadership' : module.id === '1.4' ? 'Final Challenge: Transform Your Next Gathering' : module.id === '1.6' ? 'Final Challenge: 90-Day Commitment' : 'Final Challenge: Inspire Action'}
                              </h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? 'How will you adapt your leadership approach based on the Cynefin domain? Create your action plan for navigating different contexts:' : module.id === '1.4' ? 'Choose your next important gathering. How will you transform it from routine meeting to meaningful experience?' : module.id === '1.6' ? 'Make a public commitment: What bias will you interrupt? What results will you achieve in 90 days?' : 'How will you use the Golden Circle to inspire your team, organization, or community? Document your action plan:'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Describe your team's plan for context-aware leadership using Cynefin..." : "Describe your team's plan to inspire others through the Golden Circle...") : (module.id === '1.3' ? "Describe your context-aware leadership plan..." : "Describe your inspiration plan...")}
                                className="w-full p-3 rounded-lg"
                                rows={4}
                                value={teamContributions['application-inspire'] || ''}
                                onChange={(e) => handleTeamContributionChange('application-inspire', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 248, 230, 0.95)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
                            </div>
                            
                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 248, 230, 0.9)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                              <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>Reflective Practice</h5>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem' }}>
                                {module.id === '1.3' ? '"Best practice is, by definition, past practice. The Cynefin framework teaches us that what is appropriate depends on context - simple contexts require best practice, complicated contexts require good practice, complex contexts require emergent practice."' : '"People don\'t buy WHAT you do, they buy WHY you do it. The goal is not to do business with everybody who needs what you have. The goal is to do business with people who believe what you believe."'}
                              </p>
                              <textarea 
                                placeholder={selectedTeam ? (module.id === '1.3' ? "Share your team's reflection on context-aware leadership..." : "Share your team's reflection on this question...") : (module.id === '1.3' ? "Reflect on context-aware leadership..." : "Write your reflection here...")}
                                className="w-full p-3 rounded-lg"
                                rows={3}
                                value={teamContributions['application-reflection'] || ''}
                                onChange={(e) => handleTeamContributionChange('application-reflection', e.target.value)}
                                style={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                  border: '1px solid rgba(139, 69, 19, 0.3)',
                                  color: '#5D2E0F',
                                  fontFamily: 'serif',
                                  resize: 'vertical'
                                }}
                              />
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
                          }}>Artifact</h3>
                          
                          <h4 style={{ 
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: '#5D2E0F',
                            marginBottom: '1rem'
                          }}>{selectedTeam ? `${selectedTeam.name}'s Work Summary` : 'Your Work Summary'}</h4>
                          
                          {selectedTeam ? (
                            <div className="space-y-4">
                              <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                                <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Sensing Insights</h5>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                  {teamContributions['stakeholder-mapping'] || 'No stakeholder mapping data yet...'}
                                </p>
                              </div>
                              
                              <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                                <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Tracking Data</h5>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                  {teamContributions['progress-tracking'] || 'No progress tracking data yet...'}
                                </p>
                              </div>
                              
                              <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                                <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Alignment Actions</h5>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                  {teamContributions['values-alignment'] || 'No values alignment data yet...'}
                                </p>
                              </div>
                              
                              <div className="p-3 rounded" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                                <h5 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Repairing, Restoring, Rejoicing</h5>
                                <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                  {teamContributions['restorative-practices'] || 'No repairing, restoring, rejoicing data yet...'}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem' }}>
                                Select a team to see your collaborative work summary, or sign in to create and join teams.
                              </p>
                            </div>
                          )}
                          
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
