import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import VideoBackground from "@/components/video-background";
import ModuleContent from "@/components/module-content";
import { UserProgress } from '@shared/schema';
import NoteTaking from "@/components/note-taking";
import ModulePreview from "@/components/module-preview";
import AchievementBadge from "@/components/achievement-badge";

// Simple static background for professional modules
function SimpleBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
    </div>
  );
}

export default function Module() {
  const { moduleId } = useParams();
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [startTime] = useState(Date.now());

  const { data: module } = useQuery<any>({
    queryKey: ["/api/modules", moduleId],
    retry: false,
  });

  const { data: progress } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress/user", module?.unitId],
    enabled: !!module,
    retry: false,
    meta: {
      onError: (error: Error) => {
        if (isUnauthorizedError(error)) {
          toast({
            title: "Unauthorized",
            description: "You are logged out. Logging in again...",
            variant: "destructive",
          });
          setTimeout(() => {
            window.location.href = "/api/login";
          }, 500);
          return;
        }
      }
    }
  });

  const updateProgressMutation = useMutation({
    mutationFn: async (data: { moduleId: string; completed: boolean; timeSpent: number; data?: Record<string, unknown> }) => {
      return await apiRequest("POST", "/api/progress", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress/user", module?.unitId] });
      toast({
        title: "Progress saved",
        description: "Your progress has been saved successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, isLoading, toast]);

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

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Module not found</h2>
          <Link href="/">
            <button className="themed-btn px-6 py-3 rounded-lg">Back to Dashboard</button>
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
      {isProfessionalModule ? <SimpleBackground /> : <VideoBackground />}
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href={`/unit/${module.unitId}`}>
            <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors mb-8">
              <ArrowLeft className="h-5 w-5" />
              Back to Unit
            </button>
          </Link>

          <div className="content-card p-8 text-center mb-8">
            <h1 className="font-serif text-4xl font-bold gradient-text mb-2">{module.title}</h1>
            <p className="text-xl text-gray-300 mb-4">{module.description}</p>
            
            <div className="flex justify-center gap-8 text-sm">
              <div>
                <span className="text-gray-400">Duration: </span>
                <span className="text-orange-400">{module.estimatedDuration || 60} min</span>
              </div>
              {currentProgress?.timeSpent && (
                <div>
                  <span className="text-gray-400">Time spent: </span>
                  <span className="text-orange-400">{currentProgress.timeSpent} min</span>
                </div>
              )}
              {isCompleted && (
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-green-500">Completed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Module Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Module Preview (only show if not started) */}
          {!currentProgress && (
            <ModulePreview 
              module={{
                id: module.id,
                title: module.title,
                description: module.description,
                duration: module.estimatedDuration || 60,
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
            userId={user?.id || ''}
          />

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
        </div>
      </div>
    </div>
  );
}
