import { useEffect, useState } from "react";
// Authentication removed - public access enabled
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle, Lock } from "lucide-react";
// Auth utilities removed - no longer needed
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import VideoBackground from "@/components/video-background";
import ModuleContent from "@/components/module-content";
import { Module as ModuleType, UserProgress } from '@shared/schema';
import NoteTaking from "@/components/note-taking";
import ModulePreview from "@/components/module-preview";
import AchievementBadge from "@/components/achievement-badge";
// Authentication modal removed - no longer needed
import { Button } from "@/components/ui/button";
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';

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
    <div className="relative min-h-screen overflow-auto">
      <ParchmentBackground />
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href={`/unit/${module.unitId}`}>
            <button className="flex items-center gap-2 text-amber-900 hover:text-amber-700 transition-colors mb-8"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}>
              <ArrowLeft className="h-5 w-5" />
              Back to Unit
            </button>
          </Link>

          <div className="p-8 text-center mb-8 rounded-lg"
               style={{ 
                 backgroundColor: 'rgba(255, 248, 230, 0.7)',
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

      {/* Module Content */}
      <div className="relative z-10 pb-32 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Public access enabled - show full content */}
          {module && (
            <>
              {/* Show full content for all users */}
              {!currentProgress && (
                <ModulePreview 
                  module={{
                    id: module?.id || '',
                    title: module?.title || '',
                    description: module?.description || '',
                    duration: module?.estimatedDuration || 60,
                    objectives: [
                      "Develop deeper awareness of personal leadership style",
                      "Practice inclusive communication techniques",
                      "Build skills for collaborative decision-making"
                    ],
                    difficulty: 'intermediate' as const,
                    collaborativeActivity: true
                  }}
                />
              )}

              <ModuleContent 
                module={module}
                progress={currentProgress}
                onSaveProgress={handleSaveProgress}
                onComplete={handleComplete}
                isCompleted={isCompleted}
                isSaving={updateProgressMutation.isPending}
              />

              {/* Note Taking */}
              <NoteTaking 
                moduleId={module.id}
                userId="anonymous-user"
              />
            </>
          )}

          {/* Achievement Badges */}
          <AchievementBadge 
            achievements={[
              {
                id: 'first-module',
                title: 'First Steps',
                description: 'Complete your first module',
                type: 'completion',
                icon: 'trophy',
                earnedAt: isCompleted ? new Date().toISOString() : undefined,
                progress: isCompleted ? 1 : 0,
                total: 1
              },
              {
                id: 'note-taker',
                title: 'Thoughtful Learner',
                description: 'Add notes to 5 different modules',
                type: 'consistency',
                icon: 'star',
                progress: 1,
                total: 5
              }
            ]}
            showAll={true}
          />
          
          {/* Additional Learning Resources */}
          <div className="mt-16 p-8 rounded-lg"
               style={{ 
                 backgroundColor: 'rgba(255, 248, 230, 0.7)',
                 border: '2px solid #8B4513',
                 boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
               }}>
            <h2 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '2rem',
              fontWeight: 700,
              color: '#5D2E0F',
              marginBottom: '1rem'
            }}>Learning Resources</h2>
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513',
              lineHeight: '1.8',
              marginBottom: '1rem'
            }}>
              Enhance your learning experience with these supplementary resources designed to deepen your understanding 
              of the module content. Each resource has been carefully selected to provide additional perspectives and 
              practical applications of the concepts covered.
            </p>
            <ul style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513',
              lineHeight: '1.8',
              paddingLeft: '2rem',
              listStyle: 'disc'
            }}>
              <li>Recommended readings and articles</li>
              <li>Video tutorials and demonstrations</li>
              <li>Interactive exercises and simulations</li>
              <li>Case studies from real organizations</li>
              <li>Discussion forums with peer learners</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
