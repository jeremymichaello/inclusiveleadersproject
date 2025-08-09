import { Calendar, Clock, Users, Video, MessageSquare, BookOpen, Target, Coffee, Lightbulb } from "lucide-react";

interface ModuleTimelineProps {
  moduleId: string;
  moduleTitle: string;
}

export default function ModuleSpecificTimeline({ moduleId, moduleTitle }: ModuleTimelineProps) {
  const getModuleTimeline = () => {
    // Special timeline for Module 1.5 - Granitification
    if (moduleId === "1.5") {
      return {
        overview: `Module 1.5 follows a specific learning journey: First, watch Dr. Travis Maclin's "Granitification" video to understand how organizations can preserve difference (like grains in granite) rather than assimilate it. Then, watch Verna Allee's value networks video and use her mapping framework to identify where your organization granitifies versus assimilates. Finally, design network interventions to shift from assimilation to granitification.`,
        phases: [
          {
            title: "Phase 1: Watch - Understanding Granitification",
            duration: "20 minutes",
            color: "from-gray-700/30 to-gray-800/30",
            activities: [
              {
                icon: <Video className="h-4 w-4" />,
                title: "Watch: Granitification",
                duration: "15 minutes",
                description: "Watch Dr. Maclin's video to understand granitification vs assimilation",
                type: "individual"
              },
              {
                icon: <MessageSquare className="h-4 w-4" />,
                title: "Initial Reflection",
                duration: "5 minutes",
                description: "Ask yourself: 'Where do we already granitify—and where do we still assimilate?'",
                type: "individual"
              }
            ]
          },
          {
            title: "Phase 2: Read & Map - Value Network Analysis",
            duration: "30 minutes",
            color: "from-blue-700/30 to-blue-800/30",
            activities: [
              {
                icon: <Video className="h-4 w-4" />,
                title: "Watch Verna Allee's Value Networks Video",
                duration: "10 minutes",
                description: "Learn how to map tangible/intangible value flows",
                type: "individual"
              },
              {
                icon: <BookOpen className="h-4 w-4" />,
                title: "Read Value Network Analysis PDF",
                duration: "5 minutes",
                description: "Review key concepts from Allee's framework",
                type: "individual"
              },
              {
                icon: <Target className="h-4 w-4" />,
                title: "Create Initial Value Map",
                duration: "15 minutes",
                description: "Map your organization's value exchanges (info, trust, access, care)",
                type: "individual"
              }
            ]
          },
          {
            title: "Phase 3: Overlay - Granitification Analysis",
            duration: "20 minutes",
            color: "from-green-700/30 to-green-800/30",
            activities: [
              {
                icon: <Lightbulb className="h-4 w-4" />,
                title: "Apply Maclin's Framework",
                duration: "10 minutes",
                description: "Overlay granitification concept onto your value audit (artifacts → espoused values → assumptions)",
                type: "individual"
              },
              {
                icon: <Target className="h-4 w-4" />,
                title: "Mark Granitified vs Assimilated Nodes",
                duration: "10 minutes",
                description: "On your map, identify where difference is preserved (granitified) vs flattened (assimilated)",
                type: "individual"
              }
            ]
          },
          {
            title: "Phase 4: Mini-Task - Network Interventions",
            duration: "8-10 minutes",
            color: "from-orange-700/30 to-orange-800/30",
            activities: [
              {
                icon: <Target className="h-4 w-4" />,
                title: "Identify 2 Network Tweaks",
                duration: "8-10 minutes",
                description: "Name 2 specific network tweaks to shift assimilation nodes toward granitification",
                type: "individual"
              }
            ]
          },
          {
            title: "Phase 5: Team Discussion",
            duration: "30 minutes",
            color: "from-purple-700/30 to-purple-800/30",
            activities: [
              {
                icon: <Users className="h-4 w-4" />,
                title: "Share Findings",
                duration: "15 minutes",
                description: "Present your granitified vs assimilated nodes to the team",
                type: "team"
              },
              {
                icon: <MessageSquare className="h-4 w-4" />,
                title: "Collective Strategy",
                duration: "15 minutes",
                description: "Develop team strategies for shifting organizational culture toward granitification",
                type: "team"
              }
            ]
          }
        ]
      };
    }
    
    // Default timeline for other modules
    return {
      overview: `This journey through Module ${moduleId}: ${moduleTitle} focuses on understanding and building value networks - interconnected systems where stakeholders create and exchange value for mutual benefit. Through five progressive phases, you'll learn to map, build, and sustain value networks that amplify collective impact. This module is designed for teams to work through together, balancing individual network analysis with collaborative value creation.`,
      phases: [
        {
          title: "Phase 1: Understanding Value Networks",
          duration: "Complete before team meeting",
          color: "from-gray-700/30 to-gray-800/30",
          activities: [
            {
              icon: <Video className="h-4 w-4" />,
              title: "Introduction to Value Networks",
              duration: "20 minutes",
              description: "Learn how value networks create mutual benefit through interconnected relationships and shared value creation",
              type: "individual"
            },
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Map Your Current Network",
              duration: "30 minutes",
              description: "Identify existing value exchanges in your professional and community networks",
              type: "individual"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Value Network Assessment",
              duration: "15 minutes",
              description: "Evaluate the strength and reciprocity of your current value network connections",
              type: "individual"
            }
          ]
        },
        {
          title: "Phase 2: Identifying Value Exchanges",
          duration: "Flexible timeline",
          color: "from-blue-700/30 to-blue-800/30",
          activities: [
            {
              icon: <Users className="h-4 w-4" />,
              title: "Team Value Mapping Session",
              duration: "60 minutes",
              description: "Collectively identify value flows within your team and organization's network",
              type: "team"
            },
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Value Creation Analysis",
              duration: "45 min/day",
              description: "Analyze how different stakeholders create and exchange value in your network",
              type: "individual"
            },
            {
              icon: <MessageSquare className="h-4 w-4" />,
              title: "Network Dialogue",
              duration: "30 minutes",
              description: "Discuss hidden value exchanges and untapped network potential with peers",
              type: "team"
            },
            {
              icon: <Coffee className="h-4 w-4" />,
              title: "Value Pattern Reflection",
              duration: "20 minutes",
              description: "Journal insights about value creation patterns in your networks",
              type: "individual"
            }
          ]
        },
        {
          title: "Phase 3: Building Reciprocal Connections",
          duration: "Flexible timeline",
          color: "from-green-700/30 to-green-800/30",
          activities: [
            {
              icon: <Users className="h-4 w-4" />,
              title: "Reciprocity Check-in",
              duration: "30 minutes",
              description: "Share discoveries about balanced value exchange in your networks",
              type: "team"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Connection Strategy Development",
              duration: "40 min/day",
              description: "Design strategies for creating mutually beneficial network relationships",
              type: "individual"
            },
            {
              icon: <Lightbulb className="h-4 w-4" />,
              title: "Network Building Workshop",
              duration: "90 minutes",
              description: "Practice techniques for fostering reciprocal value creation in networks",
              type: "team"
            }
          ]
        },
        {
          title: "Phase 4: Expanding Network Impact",
          duration: "Flexible timeline",
          color: "from-orange-700/30 to-orange-800/30",
          activities: [
            {
              icon: <BookOpen className="h-4 w-4" />,
              title: "Network Growth Exercises",
              duration: "45 min/day",
              description: "Identify opportunities to expand your value network's reach and impact",
              type: "individual"
            },
            {
              icon: <Users className="h-4 w-4" />,
              title: "Cross-Network Collaboration",
              duration: "60 minutes",
              description: "Connect different value networks to create new synergies",
              type: "team"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Network Impact Plan",
              duration: "60 minutes",
              description: "Create a strategic plan for leveraging value networks for collective impact",
              type: "individual"
            }
          ]
        },
        {
          title: "Phase 5: Sustaining Value Networks",
          duration: "Flexible timeline",
          color: "from-purple-700/30 to-purple-800/30",
          activities: [
            {
              icon: <Lightbulb className="h-4 w-4" />,
              title: "Network Health Assessment",
              duration: "30 minutes",
              description: "Evaluate the sustainability and resilience of your value networks",
              type: "individual"
            },
            {
              icon: <Users className="h-4 w-4" />,
              title: "Value Network Governance",
              duration: "60 minutes",
              description: "Establish principles and practices for maintaining healthy value networks",
              type: "team"
            },
            {
              icon: <Target className="h-4 w-4" />,
              title: "Create Network Artifact",
              duration: "60 minutes",
              description: "Develop a visual representation of your value network ecosystem",
              type: "individual"
            },
            {
              icon: <MessageSquare className="h-4 w-4" />,
              title: "Network Celebration",
              duration: "60 minutes",
              description: "Share network artifacts and celebrate value creation achievements",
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