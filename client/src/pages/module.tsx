import { useEffect, useState, useRef } from "react";
// Authentication removed - public access enabled
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle, Lock, User } from "lucide-react";
// Auth utilities removed - no longer needed
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import VideoBackground from "@/components/video-background";
import ModuleContent from "@/components/module-content";
import { Module as ModuleType, UserProgress } from '@shared/schema';
import NoteTaking from "@/components/note-taking";
import ModulePreview from "@/components/module-preview";
import AchievementBadge from "@/components/achievement-badge";
import ModuleHorizontalScrollbar from "@/components/module-horizontal-scrollbar";
// Authentication modal removed - no longer needed
import { Button } from "@/components/ui/button";
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import leatherTexture from '@assets/image_1754388545134.png';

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
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [startTime] = useState(Date.now());
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // Authentication modal removed

  const { data: module } = useQuery<ModuleType>({
    queryKey: ["/api/modules", moduleId],
    retry: false,
  });

  const { data: progress } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress/user", module?.unitId],
    enabled: !!module,
    retry: false,
  });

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

  // Module content sections for horizontal scrolling
  const getModuleSections = () => {
    if (!module) return [];
    
    return [
      { name: "Overview", component: "overview" },
      { name: "Learning Objectives", component: "objectives" },
      { name: "Content", component: "content" },
      { name: "Activities", component: "activities" },
      { name: "Reflection", component: "reflection" },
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

  // Don't show loading for unauthenticated users viewing modules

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
    <div className="relative min-h-screen">
      <ParchmentBackground />
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <Link href={`/unit/${module.unitId}`}>
              <button className="flex items-center gap-2 text-amber-900 hover:text-amber-700 transition-colors"
                      style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}>
                <ArrowLeft className="h-5 w-5" />
                Back to Unit
              </button>
            </Link>
            
            {/* Authentication Status in Header */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <div className="flex items-center gap-3 text-amber-900">
                  <User className="h-4 w-4" />
                  <span style={{ fontFamily: 'serif', fontSize: '0.95rem' }}>
                    {(user as any)?.username || 'User'}
                  </span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link href="/auth">
                    <button className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded text-sm transition-colors"
                            style={{ fontFamily: 'serif' }}>
                      Login
                    </button>
                  </Link>
                  <Link href="/auth">
                    <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded text-sm transition-colors"
                            style={{ fontFamily: 'serif' }}>
                      Sign Up
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="p-8 text-center mb-8 rounded-lg"
               style={{ 
                 background: `
                   linear-gradient(rgba(255, 248, 230, 0.9), rgba(255, 243, 210, 0.85)),
                   linear-gradient(rgba(20, 15, 10, 0.2), rgba(20, 15, 10, 0.2)),
                   url(${leatherTexture}) center center / cover no-repeat
                 `,
                 border: '2px solid #8B4513',
                 boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
               }}>
            <h1 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '3rem',
              fontWeight: 700,
              color: '#5D2E0F',
              textShadow: '1px 1px 2px rgba(139, 69, 19, 0.3)',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem'
            }}>{module.title}</h1>
            <p style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: '#8B4513',
              marginBottom: '1rem'
            }}>{module.description}</p>
            
            <div className="flex justify-center gap-8">
              <div>
                <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Duration: </span>
                <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>{module.estimatedDuration || 60} min</span>
              </div>
              {currentProgress?.timeSpent && (
                <div>
                  <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Time spent: </span>
                  <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>{currentProgress.timeSpent} min</span>
                </div>
              )}
              {isCompleted && (
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" style={{ color: '#2ECC40' }} />
                  <span style={{ fontFamily: 'serif', color: '#2ECC40', fontWeight: 600 }}>Completed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Module Sections Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - 300px)',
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
              className="min-w-full snap-center flex items-center justify-center p-8"
              style={{
                perspective: '1000px'
              }}
            >
              <div
                className={`relative transition-all transform-gpu`}
                style={{
                  width: '90%',
                  maxWidth: '800px',
                  height: '75vh',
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
                    {section.component === "overview" && (
                      <div className="space-y-6">
                        <div style={{ 
                          fontFamily: 'serif',
                          fontSize: '1.125rem',
                          color: '#8B4513',
                          lineHeight: '1.8',
                          marginBottom: '2rem'
                        }}>
                          {module.description}
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex justify-between" style={{ fontSize: '1rem', color: '#8B4513' }}>
                            <span style={{ fontWeight: 600 }}>Duration:</span>
                            <span>{module.estimatedDuration || 60} minutes</span>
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
                    
                    {section.component === "objectives" && (
                      <div className="space-y-6">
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
                          }}>Learning Objectives</h4>
                          <ul className="space-y-3">
                            {[
                              "Develop deeper awareness of personal leadership style",
                              "Practice inclusive communication techniques", 
                              "Build understanding of team dynamics",
                              "Apply leadership concepts to real-world scenarios"
                            ].map((objective, i) => (
                              <li key={i} style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '1rem',
                                lineHeight: '1.6'
                              }}>
                                • {objective}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    
                    {section.component === "content" && (
                      <div className="space-y-6">
                        <ModuleContent
                          module={module}
                          progress={currentProgress}
                          onSaveProgress={handleSaveProgress}
                          onComplete={handleComplete}
                          isCompleted={isCompleted}
                          isSaving={updateProgressMutation.isPending}
                        />
                      </div>
                    )}
                    
                    {section.component === "activities" && (
                      <div className="space-y-6">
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
                          }}>Interactive Activities</h4>
                          <p style={{ 
                            fontFamily: 'serif',
                            color: '#8B4513',
                            lineHeight: '1.6',
                            marginBottom: '1.5rem'
                          }}>
                            Engage with the content through practical exercises and team-based activities.
                          </p>
                          
                          <div className="space-y-4">
                            <div className="p-4 rounded border-2 border-dashed border-amber-600/40">
                              <h5 style={{ 
                                fontFamily: 'Playfair Display, serif',
                                fontWeight: 600,
                                color: '#5D2E0F',
                                marginBottom: '0.5rem'
                              }}>Discussion Prompt</h5>
                              <p style={{ 
                                fontFamily: 'serif',
                                color: '#8B4513',
                                fontSize: '0.95rem'
                              }}>
                                How does your leadership style adapt when working with diverse teams?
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
                    
                    {section.component === "reflection" && (
                      <div className="space-y-6">
                        <NoteTaking
                          moduleId={module.id}
                          onSave={(notes) => handleSaveProgress({ reflections: notes })}
                        />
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

      {/* Module Horizontal Victorian Scrollbar */}
      <ModuleHorizontalScrollbar 
        totalSections={moduleSections.length} 
        currentSection={currentSectionIndex}
        onSectionChange={handleSectionScroll}
        sectionNames={moduleSections.map(s => s.name)}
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
    </div>
  );
}
