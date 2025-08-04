import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, PlayCircle, CheckCircle } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import Starfield from "@/components/starfield";
import UnitNavigationBanner from "@/components/unit-navigation-banner";

export default function Unit() {
  const { unitId } = useParams();
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: modules = [] } = useQuery({
    queryKey: ["/api/units", unitId, "modules"],
    retry: false,
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ["/api/progress/user", unitId],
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

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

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

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      {/* Unit Navigation Banner */}
      <UnitNavigationBanner currentUnitId={unitId} />
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors mb-8">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
          </Link>

          <div className="content-card p-8 text-center mb-8">
            <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center`} 
                 style={{ background: `linear-gradient(to br, ${unit.color}, ${unit.color}88)` }}>
              <div className="text-3xl text-gray-900 font-bold">{unit.name[0]}</div>
            </div>
            <h1 className="font-serif text-4xl font-bold gradient-text mb-2">{unit.name}</h1>
            <p className={`text-xl ${unit.textColor} font-medium mb-4`}>{unit.description}</p>
            
            <div className="flex justify-center gap-8 text-sm">
              <div>
                <span className="text-gray-400">Progress: </span>
                <span className={unit.textColor}>{completedCount}/8 modules</span>
              </div>
              <div>
                <span className="text-gray-400">Estimated: </span>
                <span className={unit.textColor}>8 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules List */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {modules.map((module, index) => {
              const progress = progressMap.get(module.id);
              const isCompleted = progress?.completed || false;
              const isLocked = index > 0 && !progressMap.get(modules[index - 1]?.id)?.completed;

              return (
                <div key={module.id} className="content-card p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isCompleted ? 'bg-green-500' : isLocked ? 'bg-gray-600' : unit.textColor.replace('text-', 'bg-')
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6 text-white" />
                      ) : isLocked ? (
                        <div className="w-3 h-3 bg-gray-400 rounded-full" />
                      ) : (
                        <PlayCircle className="h-6 w-6 text-gray-900" />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold text-white mb-1">{module.title}</h3>
                      <p className="text-gray-300 text-sm mb-2">{module.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span>Duration: {module.estimatedDuration || 60} min</span>
                        {progress?.timeSpent && (
                          <span>Time spent: {progress.timeSpent} min</span>
                        )}
                      </div>
                    </div>

                    <div>
                      {isLocked ? (
                        <button disabled className="px-4 py-2 bg-gray-600 text-gray-400 rounded-lg cursor-not-allowed">
                          Locked
                        </button>
                      ) : (
                        <Link href={`/module/${module.id}`}>
                          <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            isCompleted 
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'themed-btn'
                          }`}>
                            {isCompleted ? 'Review' : progress ? 'Continue' : 'Start'}
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
