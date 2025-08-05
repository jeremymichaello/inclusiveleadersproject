import { useEffect } from "react";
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

  return (
    <div className="relative min-h-screen"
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

      {/* Modules List */}
      <div className="relative z-10 pb-32 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {modules.map((module, index) => {
              const progress = progressMap.get(module.id);
              const isCompleted = progress?.completed || false;
              const isLocked = false; // Public access - no modules are locked

              return (
                <div key={module.id} className="p-6 rounded-lg"
                     style={{ 
                       backgroundColor: 'rgba(255, 248, 230, 0.8)',
                       border: '2px solid #8B4513',
                       boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                     }}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center`}
                         style={{
                           backgroundColor: isCompleted ? '#2ECC40' : '#8B4513',
                           border: '2px solid #5D2E0F'
                         }}>
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6" style={{ color: '#FFF8E6' }} />
                      ) : isLocked ? (
                        <div className="w-3 h-3 bg-gray-400 rounded-full" />
                      ) : (
                        <PlayCircle className="h-6 w-6" style={{ color: '#FFF8E6' }} />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 style={{ 
                        fontFamily: 'Playfair Display, serif',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#5D2E0F',
                        marginBottom: '0.25rem'
                      }}>{module.title}</h3>
                      <p style={{ 
                        fontFamily: 'serif',
                        fontSize: '0.875rem',
                        color: '#8B4513',
                        fontStyle: 'italic',
                        marginBottom: '0.5rem'
                      }}>{module.description}</p>
                      <div className="flex items-center gap-4" style={{ fontSize: '0.75rem', color: '#8B4513' }}>
                        <span>Duration: {module.estimatedDuration || 60} min</span>
                        {progress?.timeSpent && (
                          <span>Time spent: {progress.timeSpent} min</span>
                        )}
                      </div>
                    </div>

                    <div>
                      {isLocked ? (
                        <button disabled className="px-4 py-2 rounded-lg cursor-not-allowed"
                                style={{ 
                                  backgroundColor: '#D3D3D3',
                                  color: '#808080',
                                  fontFamily: 'serif'
                                }}>
                          Locked
                        </button>
                      ) : (
                        <Link href={`/module/${module.id}`}>
                          <button className="px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                                  style={{ 
                                    backgroundColor: isCompleted ? '#2ECC40' : '#8B4513',
                                    color: '#FFF8E6',
                                    fontFamily: 'Playfair Display, serif',
                                    border: '2px solid #5D2E0F',
                                    boxShadow: '0 2px 4px rgba(93, 46, 15, 0.3)'
                                  }}>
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
          
          {/* Add extra content for scrolling demonstration */}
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
            }}>About This Unit</h2>
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513',
              lineHeight: '1.8',
              marginBottom: '1rem'
            }}>
              This comprehensive learning unit is designed to provide you with deep insights and practical knowledge 
              in leadership development. Each module builds upon the previous one, creating a cohesive learning journey 
              that will transform your understanding and approach to inclusive leadership.
            </p>
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513',
              lineHeight: '1.8',
              marginBottom: '1rem'
            }}>
              Through interactive exercises, real-world case studies, and reflective practices, you'll develop 
              the skills necessary to lead with empathy, understanding, and effectiveness in diverse environments.
            </p>
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513',
              lineHeight: '1.8'
            }}>
              Take your time with each module, engage with the content deeply, and don't hesitate to revisit 
              completed modules to reinforce your learning. The journey to inclusive leadership is ongoing, 
              and these modules are your companions along the way.
            </p>
          </div>
        </div>
      </div>
      
      {/* Horizontal Victorian Scrollbar */}
      <HorizontalVictorianScrollbar totalModules={modules.length} />
    </div>
  );
}
