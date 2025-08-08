import { useState } from "react";
import { Calendar, Clock, Users, CheckCircle, PlayCircle, Video, MessageSquare, Award, BookOpen, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TimelinePhase {
  week: string;
  title: string;
  activities: {
    day: string;
    activity: string;
    type: "individual" | "team" | "hybrid";
    duration: string;
    icon: JSX.Element;
    description: string;
  }[];
}

export default function ModuleTimeline({ onClose }: { onClose: () => void }) {
  const [selectedUnit, setSelectedUnit] = useState<"north" | "east" | "south" | "west">("north");
  
  const unitTimelines: Record<string, TimelinePhase[]> = {
    north: [
      {
        week: "Pre-Week: Preparation",
        title: "Foundation Setting",
        activities: [
          {
            day: "7 days before",
            activity: "Watch Introduction Video",
            type: "individual",
            duration: "20 minutes",
            icon: <Video className="h-4 w-4" />,
            description: "Team members individually watch the NORTH direction overview video to understand sensing and grounding concepts"
          },
          {
            day: "5 days before",
            activity: "Complete Self-Assessment",
            type: "individual",
            duration: "15 minutes",
            icon: <Target className="h-4 w-4" />,
            description: "Take the leadership assessment to establish baseline understanding of personal leadership style"
          },
          {
            day: "3 days before",
            activity: "Read Pre-Module Materials",
            type: "individual",
            duration: "30 minutes",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Review grounding ritual concepts and prepare reflection questions for team discussion"
          }
        ]
      },
      {
        week: "Week 1: WHY - Your Purpose",
        title: "Discovery & Exploration",
        activities: [
          {
            day: "Monday",
            activity: "Team Kickoff Meeting",
            type: "team",
            duration: "60 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Gather as a team to discuss individual insights from pre-work and establish team norms"
          },
          {
            day: "Tuesday-Wednesday",
            activity: "Complete Phase 1 Exercises",
            type: "individual",
            duration: "45 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Work through sensing exercises and personal purpose exploration activities"
          },
          {
            day: "Thursday",
            activity: "Peer Discussion Forum",
            type: "hybrid",
            duration: "30 minutes",
            icon: <MessageSquare className="h-4 w-4" />,
            description: "Share insights in team discussion forum and respond to at least two teammates"
          },
          {
            day: "Friday",
            activity: "Weekly Reflection",
            type: "individual",
            duration: "20 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Complete weekly reflection journal and prepare insights for next week"
          }
        ]
      },
      {
        week: "Week 2: HOW - Your Process",
        title: "Building & Practicing",
        activities: [
          {
            day: "Monday",
            activity: "Team Check-in",
            type: "team",
            duration: "30 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Share weekly reflections and discuss tracking methods that work for each member"
          },
          {
            day: "Tuesday-Thursday",
            activity: "Phase 2 Activities",
            type: "individual",
            duration: "40 minutes daily",
            icon: <Target className="h-4 w-4" />,
            description: "Practice tracking techniques and develop personal accountability systems"
          },
          {
            day: "Friday",
            activity: "Team Workshop",
            type: "team",
            duration: "90 minutes",
            icon: <PlayCircle className="h-4 w-4" />,
            description: "Collaborative workshop to practice skills together and provide peer feedback"
          }
        ]
      },
      {
        week: "Week 3: WHAT - Your Impact",
        title: "Integration & Application",
        activities: [
          {
            day: "Monday-Tuesday",
            activity: "Phase 3 Exercises",
            type: "individual",
            duration: "45 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Work on aligning personal values with leadership actions"
          },
          {
            day: "Wednesday",
            activity: "Peer Coaching Session",
            type: "hybrid",
            duration: "60 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Partner with a teammate for mutual coaching and support"
          },
          {
            day: "Thursday",
            activity: "Create Module Artifact",
            type: "individual",
            duration: "60 minutes",
            icon: <Award className="h-4 w-4" />,
            description: "Develop your personal leadership artifact representing NORTH direction learning"
          },
          {
            day: "Friday",
            activity: "Celebration & Completion",
            type: "team",
            duration: "60 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Present artifacts to team, celebrate achievements, and complete module"
          }
        ]
      }
    ],
    east: [
      {
        week: "Pre-Week: Preparation",
        title: "Vision Setting",
        activities: [
          {
            day: "7 days before",
            activity: "Watch EAST Overview Video",
            type: "individual",
            duration: "20 minutes",
            icon: <Video className="h-4 w-4" />,
            description: "Understand tracking and measurement concepts for leadership development"
          },
          {
            day: "5 days before",
            activity: "Goal Setting Exercise",
            type: "individual",
            duration: "30 minutes",
            icon: <Target className="h-4 w-4" />,
            description: "Define personal and professional goals for the EAST journey"
          },
          {
            day: "2 days before",
            activity: "Team Alignment Call",
            type: "team",
            duration: "45 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Align on team goals and establish accountability partnerships"
          }
        ]
      },
      {
        week: "Week 1: Data & Insights",
        title: "Tracking Foundation",
        activities: [
          {
            day: "Monday",
            activity: "Kickoff Workshop",
            type: "team",
            duration: "90 minutes",
            icon: <PlayCircle className="h-4 w-4" />,
            description: "Learn tracking methodologies and set up personal dashboards"
          },
          {
            day: "Tuesday-Wednesday",
            activity: "Daily Tracking Practice",
            type: "individual",
            duration: "15 minutes daily",
            icon: <Clock className="h-4 w-4" />,
            description: "Begin daily tracking of leadership behaviors and decisions"
          },
          {
            day: "Thursday",
            activity: "Mid-week Check-in",
            type: "hybrid",
            duration: "30 minutes",
            icon: <MessageSquare className="h-4 w-4" />,
            description: "Share tracking insights and troubleshoot challenges with peers"
          },
          {
            day: "Friday",
            activity: "Data Review Session",
            type: "individual",
            duration: "45 minutes",
            icon: <Target className="h-4 w-4" />,
            description: "Analyze first week's data and identify patterns"
          }
        ]
      },
      {
        week: "Week 2: Implementation",
        title: "Applying Insights",
        activities: [
          {
            day: "Monday",
            activity: "Weekly Planning Session",
            type: "team",
            duration: "45 minutes",
            icon: <Target className="h-4 w-4" />,
            description: "Review tracking data and plan implementation strategies"
          },
          {
            day: "Tuesday-Wednesday",
            activity: "Field Application",
            type: "individual",
            duration: "60 minutes daily",
            icon: <PlayCircle className="h-4 w-4" />,
            description: "Apply tracking insights to real leadership situations"
          },
          {
            day: "Thursday",
            activity: "Peer Review Session",
            type: "hybrid",
            duration: "45 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Exchange feedback on tracking methods and outcomes"
          },
          {
            day: "Friday",
            activity: "Progress Documentation",
            type: "individual",
            duration: "30 minutes",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Document key learnings and prepare weekly report"
          }
        ]
      },
      {
        week: "Week 3: Mastery & Integration",
        title: "Excellence Through Tracking",
        activities: [
          {
            day: "Monday-Tuesday",
            activity: "Advanced Tracking Methods",
            type: "individual",
            duration: "45 minutes daily",
            icon: <Target className="h-4 w-4" />,
            description: "Explore advanced metrics and measurement techniques"
          },
          {
            day: "Wednesday",
            activity: "Team Analytics Workshop",
            type: "team",
            duration: "90 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Analyze team data collectively and identify improvement areas"
          },
          {
            day: "Thursday",
            activity: "Create Tracking Artifact",
            type: "individual",
            duration: "60 minutes",
            icon: <Award className="h-4 w-4" />,
            description: "Develop a personal tracking system or dashboard as your EAST artifact"
          },
          {
            day: "Friday",
            activity: "Showcase & Celebration",
            type: "team",
            duration: "60 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Present tracking systems, share insights, and celebrate EAST completion"
          }
        ]
      }
    ],
    south: [
      {
        week: "Pre-Week: Preparation",
        title: "Relationship Building",
        activities: [
          {
            day: "7 days before",
            activity: "Watch SOUTH Introduction",
            type: "individual",
            duration: "20 minutes",
            icon: <Video className="h-4 w-4" />,
            description: "Learn about alignment and relationship-building in leadership"
          },
          {
            day: "4 days before",
            activity: "Stakeholder Mapping",
            type: "individual",
            duration: "40 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Map key relationships and identify collaboration opportunities"
          },
          {
            day: "1 day before",
            activity: "Team Introduction Circle",
            type: "team",
            duration: "60 minutes",
            icon: <MessageSquare className="h-4 w-4" />,
            description: "Deep introductions and sharing of personal leadership stories"
          }
        ]
      },
      {
        week: "Week 1: WHY - Your Purpose",
        title: "Alignment Foundation",
        activities: [
          {
            day: "Monday",
            activity: "Values Alignment Workshop",
            type: "team",
            duration: "75 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Explore personal and organizational values for authentic alignment"
          },
          {
            day: "Tuesday-Wednesday",
            activity: "Relationship Building Exercises",
            type: "individual",
            duration: "45 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Practice empathy-building and active listening techniques"
          },
          {
            day: "Thursday",
            activity: "Partner Conversations",
            type: "hybrid",
            duration: "60 minutes",
            icon: <MessageSquare className="h-4 w-4" />,
            description: "One-on-one dialogues with team members to deepen connections"
          },
          {
            day: "Friday",
            activity: "Reflection & Integration",
            type: "individual",
            duration: "30 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Journal about alignment discoveries and relationship insights"
          }
        ]
      },
      {
        week: "Week 2: HOW - Your Process",
        title: "Building Bridges",
        activities: [
          {
            day: "Monday",
            activity: "Communication Styles Assessment",
            type: "team",
            duration: "60 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Understand diverse communication preferences within the team"
          },
          {
            day: "Tuesday-Thursday",
            activity: "Bridge-Building Activities",
            type: "individual",
            duration: "40 minutes daily",
            icon: <Target className="h-4 w-4" />,
            description: "Practice conflict resolution and collaborative problem-solving"
          },
          {
            day: "Friday",
            activity: "Team Alignment Session",
            type: "team",
            duration: "90 minutes",
            icon: <PlayCircle className="h-4 w-4" />,
            description: "Collaborative workshop to align team goals and create shared vision"
          }
        ]
      },
      {
        week: "Week 3: WHAT - Your Impact",
        title: "Collective Impact",
        activities: [
          {
            day: "Monday-Tuesday",
            activity: "Impact Mapping",
            type: "individual",
            duration: "50 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Identify how aligned relationships create broader organizational impact"
          },
          {
            day: "Wednesday",
            activity: "Collaboration Lab",
            type: "hybrid",
            duration: "75 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Co-create solutions to real organizational challenges"
          },
          {
            day: "Thursday",
            activity: "Create Alignment Artifact",
            type: "individual",
            duration: "60 minutes",
            icon: <Award className="h-4 w-4" />,
            description: "Develop a team charter or collaboration framework as your SOUTH artifact"
          },
          {
            day: "Friday",
            activity: "Unity Celebration",
            type: "team",
            duration: "60 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Share artifacts, celebrate relationships built, and complete SOUTH journey"
          }
        ]
      }
    ],
    west: [
      {
        week: "Pre-Week: Preparation",
        title: "Restoration & Renewal",
        activities: [
          {
            day: "7 days before",
            activity: "Watch WEST Overview",
            type: "individual",
            duration: "20 minutes",
            icon: <Video className="h-4 w-4" />,
            description: "Understand repair, restore, and rejoice principles"
          },
          {
            day: "5 days before",
            activity: "Resilience Assessment",
            type: "individual",
            duration: "25 minutes",
            icon: <Target className="h-4 w-4" />,
            description: "Evaluate current resilience levels and identify areas for growth"
          },
          {
            day: "2 days before",
            activity: "Team Wellness Check",
            type: "team",
            duration: "45 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Discuss team wellbeing and establish support structures"
          }
        ]
      },
      {
        week: "Week 1: WHY - Your Purpose",
        title: "Understanding Restoration",
        activities: [
          {
            day: "Monday",
            activity: "Resilience Workshop",
            type: "team",
            duration: "75 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Explore personal and collective resilience strategies"
          },
          {
            day: "Tuesday-Wednesday",
            activity: "Self-Care Planning",
            type: "individual",
            duration: "40 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Develop personalized restoration and self-care practices"
          },
          {
            day: "Thursday",
            activity: "Peer Support Circle",
            type: "hybrid",
            duration: "60 minutes",
            icon: <MessageSquare className="h-4 w-4" />,
            description: "Share challenges and offer mutual support in small groups"
          },
          {
            day: "Friday",
            activity: "Restoration Reflection",
            type: "individual",
            duration: "30 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Journal about restoration needs and renewal opportunities"
          }
        ]
      },
      {
        week: "Week 2: HOW - Your Process",
        title: "Practicing Renewal",
        activities: [
          {
            day: "Monday",
            activity: "Energy Management Session",
            type: "team",
            duration: "60 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Learn techniques for sustainable energy and avoiding burnout"
          },
          {
            day: "Tuesday-Thursday",
            activity: "Renewal Practices",
            type: "individual",
            duration: "30 minutes daily",
            icon: <Target className="h-4 w-4" />,
            description: "Implement daily renewal rituals and mindfulness practices"
          },
          {
            day: "Friday",
            activity: "Team Renewal Workshop",
            type: "team",
            duration: "90 minutes",
            icon: <PlayCircle className="h-4 w-4" />,
            description: "Create team rituals for collective restoration and celebration"
          }
        ]
      },
      {
        week: "Week 3: WHAT - Your Impact",
        title: "Rejoicing & Integration",
        activities: [
          {
            day: "Monday-Tuesday",
            activity: "Integration Exercises",
            type: "individual",
            duration: "45 minutes daily",
            icon: <BookOpen className="h-4 w-4" />,
            description: "Synthesize learnings from all four directions into unified practice"
          },
          {
            day: "Wednesday",
            activity: "Wisdom Sharing Circle",
            type: "hybrid",
            duration: "75 minutes",
            icon: <Users className="h-4 w-4" />,
            description: "Share key insights and wisdom gained from the full journey"
          },
          {
            day: "Thursday",
            activity: "Create Restoration Artifact",
            type: "individual",
            duration: "60 minutes",
            icon: <Award className="h-4 w-4" />,
            description: "Develop a personal renewal plan or team wellness framework as your WEST artifact"
          },
          {
            day: "Friday",
            activity: "Journey Celebration",
            type: "team",
            duration: "90 minutes",
            icon: <CheckCircle className="h-4 w-4" />,
            description: "Grand celebration of completing all four directions, share artifacts, and rejoice in transformation"
          }
        ]
      }
    ]
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "individual":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "team":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "hybrid":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const unitColors = {
    north: { bg: "from-blue-900/30 to-indigo-900/30", border: "border-blue-700/30", text: "text-blue-400" },
    east: { bg: "from-green-900/30 to-emerald-900/30", border: "border-green-700/30", text: "text-green-400" },
    south: { bg: "from-orange-900/30 to-red-900/30", border: "border-orange-700/30", text: "text-orange-400" },
    west: { bg: "from-purple-900/30 to-pink-900/30", border: "border-purple-700/30", text: "text-purple-400" }
  };

  const currentTimeline = unitTimelines[selectedUnit] || unitTimelines.north;
  const currentColors = unitColors[selectedUnit];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-gray-700">
        <div className={`bg-gradient-to-r ${currentColors.bg} ${currentColors.border} border-b p-6`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Calendar className={`h-8 w-8 ${currentColors.text}`} />
              <h2 className="text-2xl font-bold text-gray-100">Module Completion Timeline</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 transition-colors"
            >
              ✕
            </button>
          </div>
          
          <div className="flex gap-2">
            {(["north", "east", "south", "west"] as const).map((unit) => (
              <Button
                key={unit}
                onClick={() => setSelectedUnit(unit)}
                variant={selectedUnit === unit ? "default" : "outline"}
                className={`capitalize ${selectedUnit === unit ? unitColors[unit].text : ""}`}
              >
                {unit}
              </Button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto custom-vertical-scrollbar p-6" style={{ maxHeight: "calc(90vh - 140px)" }}>
          <div className="mb-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Recommended Schedule Overview</h3>
            <p className="text-gray-400 text-sm">
              This timeline provides an optimal learning path for completing the {selectedUnit.toUpperCase()} unit. 
              The schedule balances individual reflection with team collaboration for maximum impact.
            </p>
            <div className="flex gap-4 mt-3">
              <div className="flex items-center gap-2">
                <Badge className={getTypeColor("individual")}>Individual</Badge>
                <span className="text-xs text-gray-400">Self-paced work</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getTypeColor("team")}>Team</Badge>
                <span className="text-xs text-gray-400">Group activities</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getTypeColor("hybrid")}>Hybrid</Badge>
                <span className="text-xs text-gray-400">Flexible format</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {currentTimeline.map((phase, phaseIndex) => (
              <Card key={phaseIndex} className="bg-gray-800/50 border-gray-700">
                <CardHeader className={`bg-gradient-to-r ${currentColors.bg} ${currentColors.border} border-b`}>
                  <CardTitle className="flex items-center justify-between">
                    <span className={currentColors.text}>{phase.week}</span>
                    <span className="text-gray-300 text-sm font-normal">{phase.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-700">
                    {phase.activities.map((activity, activityIndex) => (
                      <div key={activityIndex} className="p-4 hover:bg-gray-700/30 transition-colors">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-32">
                            <p className="text-sm font-semibold text-gray-300">{activity.day}</p>
                            <p className="text-xs text-gray-500 mt-1">{activity.duration}</p>
                          </div>
                          <div className="flex-shrink-0 mt-1">
                            <div className={`p-2 rounded-lg ${currentColors.bg} ${currentColors.border} border`}>
                              {activity.icon}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-gray-200">{activity.activity}</h4>
                              <Badge className={getTypeColor(activity.type)}>
                                {activity.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-400">{activity.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-900/20 rounded-lg border border-yellow-700/30">
            <h3 className="text-yellow-400 font-semibold mb-2">💡 Best Practices</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Schedule team meetings at the beginning of each week to maintain momentum</li>
              <li>• Complete individual work before team sessions for richer discussions</li>
              <li>• Use the discussion forums throughout the week, not just on designated days</li>
              <li>• Allow flexibility for team members' schedules while maintaining core deadlines</li>
              <li>• Celebrate small wins and completions to maintain engagement</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}