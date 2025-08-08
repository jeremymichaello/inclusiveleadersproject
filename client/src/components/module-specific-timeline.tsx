import { Calendar, Clock, Users, Video, MessageSquare, BookOpen, Target, Coffee, Lightbulb } from "lucide-react";

interface ModuleTimelineProps {
  moduleId: string;
  moduleTitle: string;
}

export default function ModuleSpecificTimeline({ moduleId, moduleTitle }: ModuleTimelineProps) {
  const getModuleTimeline = () => {
    return {
      overview: `This 3-week journey through Module ${moduleId}: ${moduleTitle} is designed for teams to work through together, balancing individual reflection with collaborative learning.`,
      phases: [
        {
          title: "Pre-Week: Individual Preparation",
          duration: "Complete 7 days before team meeting",
          color: "from-gray-700/30 to-gray-800/30",
          activities: [
            {
              icon: <Video className="h-4 w-4" />,
              title: "Watch Module Video",
              duration: "20 minutes",
              description: "View the module introduction video to understand core concepts",
              type: "individual"
            },
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Read Embedded Content",
              duration: "30 minutes",
              description: "Review the module's embedded readings and case studies",
              type: "individual"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Complete Self-Assessment",
              duration: "15 minutes",
              description: "Reflect on your current understanding and set personal goals",
              type: "individual"
            }
          ]
        },
        {
          title: "Week 1: WHY - Discover Your Purpose",
          duration: "Days 1-7",
          color: "from-blue-700/30 to-blue-800/30",
          activities: [
            {
              icon: <Users className="h-4 w-4" />,
              title: "Team Kickoff Meeting",
              duration: "60 minutes",
              description: "Monday: Gather to share insights from pre-work and explore the WHY together",
              type: "team"
            },
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Individual WHY Exercises",
              duration: "45 min/day",
              description: "Tuesday-Wednesday: Complete Phase 1 activities and reflection questions",
              type: "individual"
            },
            {
              icon: <MessageSquare className="h-4 w-4" />,
              title: "Peer Discussion",
              duration: "30 minutes",
              description: "Thursday: Share your WHY discoveries in team forum or chat",
              type: "team"
            },
            {
              icon: <Coffee className="h-4 w-4" />,
              title: "Reflection & Integration",
              duration: "20 minutes",
              description: "Friday: Journal your insights and prepare for next week",
              type: "individual"
            }
          ]
        },
        {
          title: "Week 2: HOW - Build Your Process",
          duration: "Days 8-14",
          color: "from-green-700/30 to-green-800/30",
          activities: [
            {
              icon: <Users className="h-4 w-4" />,
              title: "Monday Check-in",
              duration: "30 minutes",
              description: "Share Week 1 reflections and align on HOW principles",
              type: "team"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Process Development",
              duration: "40 min/day",
              description: "Tuesday-Thursday: Work through Phase 2 exercises on values and principles",
              type: "individual"
            },
            {
              icon: <Lightbulb className="h-4 w-4" />,
              title: "Team Workshop",
              duration: "90 minutes",
              description: "Friday: Collaborative session to practice and refine your HOWs together",
              type: "team"
            }
          ]
        },
        {
          title: "Week 3: WHAT - Create Your Impact",
          duration: "Days 15-21",
          color: "from-orange-700/30 to-orange-800/30",
          activities: [
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Impact Exercises",
              duration: "45 min/day",
              description: "Monday-Tuesday: Complete Phase 3 activities on tangible outcomes",
              type: "individual"
            },
            {
              icon: <Users className="h-4 w-4" />,
              title: "Peer Coaching",
              duration: "60 minutes",
              description: "Wednesday: Partner sessions for feedback and support",
              type: "team"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Create Module Artifact",
              duration: "60 minutes",
              description: "Thursday: Develop your personal artifact representing module learnings",
              type: "individual"
            },
            {
              icon: <MessageSquare className="h-4 w-4" />,
              title: "Celebration & Completion",
              duration: "60 minutes",
              description: "Friday: Present artifacts, celebrate achievements, complete module",
              type: "team"
            }
          ]
        }
      ]
    };
  };

  const timeline = getModuleTimeline();

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "individual":
        return "bg-blue-500/10 border-blue-500/20 text-blue-400";
      case "team":
        return "bg-green-500/10 border-green-500/20 text-green-400";
      default:
        return "bg-gray-500/10 border-gray-500/20 text-gray-400";
    }
  };

  return (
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
          marginBottom: '1rem'
        }}>
          Team Timeline Guide
        </h3>
        
        <p style={{ 
          fontFamily: 'serif', 
          color: '#8B4513', 
          lineHeight: '1.6',
          marginBottom: '1.5rem'
        }}>
          {timeline.overview}
        </p>

        <div className="space-y-6">
          {timeline.phases.map((phase, phaseIndex) => (
            <div key={phaseIndex} 
                 className="rounded-lg overflow-hidden"
                 style={{ 
                   backgroundColor: 'rgba(255, 248, 230, 0.05)',
                   border: '1px solid rgba(139, 69, 19, 0.2)'
                 }}>
              <div className={`bg-gradient-to-r ${phase.color} p-4`}>
                <div className="flex items-center justify-between">
                  <h4 style={{ 
                    fontFamily: 'serif', 
                    fontWeight: 600, 
                    color: '#FFF8E6',
                    fontSize: '1.1rem'
                  }}>
                    {phase.title}
                  </h4>
                  <span className="flex items-center gap-2 text-sm" style={{ color: '#FFD4A3' }}>
                    <Clock className="h-4 w-4" />
                    {phase.duration}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                {phase.activities.map((activity, actIndex) => (
                  <div key={actIndex} 
                       className="flex items-start gap-3 p-3 rounded-lg"
                       style={{ 
                         backgroundColor: 'rgba(255, 248, 230, 0.03)',
                         border: '1px solid rgba(139, 69, 19, 0.1)'
                       }}>
                    <div className={`p-2 rounded-lg border ${getTypeStyle(activity.type)}`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h5 style={{ 
                          fontFamily: 'serif', 
                          fontWeight: 600, 
                          color: '#D2691E',
                          fontSize: '0.95rem'
                        }}>
                          {activity.title}
                        </h5>
                        <span className="text-xs px-2 py-1 rounded" 
                              style={{ 
                                backgroundColor: 'rgba(139, 69, 19, 0.1)',
                                color: '#CD853F'
                              }}>
                          {activity.duration}
                        </span>
                      </div>
                      <p style={{ 
                        fontFamily: 'serif', 
                        color: '#8B7355',
                        fontSize: '0.85rem',
                        lineHeight: '1.5'
                      }}>
                        {activity.description}
                      </p>
                      <div className="mt-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          activity.type === 'individual' 
                            ? 'bg-blue-900/30 text-blue-400' 
                            : 'bg-green-900/30 text-green-400'
                        }`}>
                          {activity.type === 'individual' ? '👤 Individual' : '👥 Team'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg" 
             style={{ 
               backgroundColor: 'rgba(255, 215, 0, 0.05)',
               border: '1px solid rgba(255, 215, 0, 0.2)'
             }}>
          <p style={{ 
            fontFamily: 'serif', 
            color: '#D2691E',
            fontSize: '0.9rem',
            lineHeight: '1.6'
          }}>
            <strong>💡 Pro Tip:</strong> Schedule your team meetings in advance and protect this time. The magic happens when you combine individual reflection with collective wisdom. Use your team's collaborative workspace to share insights between meetings.
          </p>
        </div>
      </div>
    </div>
  );
}