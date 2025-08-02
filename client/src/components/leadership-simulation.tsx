import { memo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  PlayCircle, 
  Brain,
  Target,
  Users,
  Zap,
  CheckCircle,
  Clock,
  Star,
  Award,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Eye,
  RotateCcw,
  ChevronRight,
  Trophy,
  AlertCircle,
  Lightbulb
} from "lucide-react";

interface SimulationScenario {
  id: string;
  title: string;
  description: string;
  category: "conflict_resolution" | "team_building" | "decision_making" | "change_management" | "communication";
  difficulty: "beginner" | "intermediate" | "advanced" | "expert";
  estimatedTime: number;
  prerequisite?: string;
  profileTypes: string[];
  isUnlocked: boolean;
  isCompleted: boolean;
  bestScore?: number;
  attempts: number;
}

interface SimulationDecision {
  id: string;
  text: string;
  profileAffinity: string[];
  consequences: {
    immediate: string;
    longTerm: string;
  };
  scoreImpact: number;
}

interface ActiveSimulation {
  id: string;
  scenario: SimulationScenario;
  currentStep: number;
  totalSteps: number;
  context: string;
  question: string;
  decisions: SimulationDecision[];
  score: number;
  feedback: string[];
}

interface SimulationResult {
  scenarioId: string;
  score: number;
  completedAt: string;
  timeSpent: number;
  keyDecisions: string[];
  learningPoints: string[];
  recommendedNext: string[];
}

interface LeadershipSimulationProps {
  completedSimulations: number;
  className?: string;
}

const LeadershipSimulation = memo(({ 
  completedSimulations, 
  className = "" 
}: LeadershipSimulationProps) => {
  const [activeView, setActiveView] = useState<"library" | "active" | "results">("library");
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: scenarios = [] } = useQuery<SimulationScenario[]>({
    queryKey: ["/api/gamification/simulation-scenarios"],
    retry: false,
  });

  const { data: activeSimulation } = useQuery<ActiveSimulation | null>({
    queryKey: ["/api/gamification/active-simulation"],
    retry: false,
  });

  const { data: recentResults = [] } = useQuery<SimulationResult[]>({
    queryKey: ["/api/gamification/simulation-results"],
    retry: false,
  });

  // Mock simulation scenarios
  const mockScenarios: SimulationScenario[] = scenarios.length > 0 ? scenarios : [
    {
      id: "conflict_team_disagreement",
      title: "Team Direction Disagreement",
      description: "Two senior team members have opposing views on project direction, creating tension.",
      category: "conflict_resolution",
      difficulty: "beginner",
      estimatedTime: 15,
      profileTypes: ["NORTH", "SOUTH"],
      isUnlocked: true,
      isCompleted: true,
      bestScore: 85,
      attempts: 2
    },
    {
      id: "change_remote_transition",
      title: "Remote Work Transition",
      description: "Lead your team through a sudden shift to remote work while maintaining productivity.",
      category: "change_management",
      difficulty: "intermediate",
      estimatedTime: 20,
      profileTypes: ["EAST", "WEST"],
      isUnlocked: true,
      isCompleted: true,
      bestScore: 78,
      attempts: 1
    },
    {
      id: "decision_budget_cuts",
      title: "Budget Reduction Crisis",
      description: "Make tough decisions about resource allocation during budget constraints.",
      category: "decision_making",
      difficulty: "advanced",
      estimatedTime: 25,
      profileTypes: ["NORTH", "EAST"],
      isUnlocked: true,
      isCompleted: false,
      attempts: 0
    },
    {
      id: "team_building_diverse",
      title: "Building Inclusive Teams",
      description: "Create psychological safety and inclusion in a culturally diverse team.",
      category: "team_building",
      difficulty: "intermediate",
      estimatedTime: 18,
      profileTypes: ["SOUTH", "WEST"],
      isUnlocked: true,
      isCompleted: false,
      attempts: 1
    },
    {
      id: "communication_crisis",
      title: "Crisis Communication",
      description: "Communicate effectively during a company-wide crisis while maintaining morale.",
      category: "communication",
      difficulty: "expert",
      estimatedTime: 30,
      prerequisite: "conflict_team_disagreement",
      profileTypes: ["NORTH", "SOUTH", "EAST", "WEST"],
      isUnlocked: false,
      isCompleted: false,
      attempts: 0
    },
    {
      id: "decision_promotion_choice",
      title: "Promotion Decision Dilemma",
      description: "Choose between two equally qualified candidates with different strengths.",
      category: "decision_making",
      difficulty: "advanced",
      estimatedTime: 22,
      profileTypes: ["NORTH", "EAST"],
      isUnlocked: true,
      isCompleted: false,
      attempts: 0
    }
  ];

  const mockActiveSimulation: ActiveSimulation | null = activeSimulation || null;

  const mockResults: SimulationResult[] = recentResults.length > 0 ? recentResults : [
    {
      scenarioId: "conflict_team_disagreement",
      score: 85,
      completedAt: new Date(Date.now() - 172800000).toISOString(),
      timeSpent: 18,
      keyDecisions: [
        "Scheduled separate one-on-ones with each team member",
        "Facilitated a structured discussion focused on project outcomes",
        "Established clear decision-making criteria"
      ],
      learningPoints: [
        "Active listening builds trust during conflicts",
        "Focusing on shared goals reduces personal tensions",
        "Clear processes prevent future disagreements"
      ],
      recommendedNext: ["change_remote_transition", "team_building_diverse"]
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "conflict_resolution":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "team_building":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "decision_making":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "change_management":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "communication":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "text-green-400";
      case "intermediate":
        return "text-blue-400";
      case "advanced":
        return "text-orange-400";
      case "expert":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const filteredScenarios = mockScenarios.filter(scenario => 
    selectedCategory === "all" || scenario.category === selectedCategory
  );

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Simulation Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30">
          <CardContent className="p-4 text-center">
            <PlayCircle className="h-8 w-8 mx-auto mb-2 text-purple-400" />
            <p className="text-2xl font-bold text-purple-400">{completedSimulations}</p>
            <p className="text-xs text-purple-300">Completed</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-blue-400" />
            <p className="text-2xl font-bold text-blue-400">
              {mockResults.length > 0 ? Math.round(mockResults.reduce((acc, r) => acc + r.score, 0) / mockResults.length) : 0}
            </p>
            <p className="text-xs text-blue-300">Avg Score</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30">
          <CardContent className="p-4 text-center">
            <Brain className="h-8 w-8 mx-auto mb-2 text-green-400" />
            <p className="text-2xl font-bold text-green-400">{mockScenarios.filter(s => s.isUnlocked).length}</p>
            <p className="text-xs text-green-300">Available</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
            <p className="text-2xl font-bold text-yellow-400">
              {mockScenarios.filter(s => s.bestScore && s.bestScore >= 80).length}
            </p>
            <p className="text-xs text-yellow-300">Excellence</p>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        {[
          { id: "library", label: "Scenario Library", icon: BookOpen },
          { id: "results", label: "Results & Progress", icon: TrendingUp }
        ].map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant={activeView === id ? "default" : "outline"}
            onClick={() => setActiveView(id as any)}
            className={`flex items-center gap-2 ${
              activeView === id ? 'bg-purple-600' : 'border-gray-600'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        ))}
      </div>

      {/* Scenario Library */}
      {activeView === "library" && (
        <div className="space-y-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {["all", "conflict_resolution", "team_building", "decision_making", "change_management", "communication"].map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`capitalize ${selectedCategory === category ? 'bg-purple-600' : 'border-gray-600'}`}
              >
                {category.replace('_', ' ')}
              </Button>
            ))}
          </div>

          {/* Scenario Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {filteredScenarios.map((scenario) => (
              <Card 
                key={scenario.id} 
                className={`relative transition-all duration-300 hover:scale-105 ${
                  scenario.isUnlocked 
                    ? 'bg-gray-800/50 border-gray-700 cursor-pointer' 
                    : 'bg-gray-800/30 border-gray-800'
                }`}
                onClick={() => scenario.isUnlocked && setSelectedScenario(scenario.id)}
              >
                {!scenario.isUnlocked && (
                  <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center rounded-lg">
                    <div className="text-center">
                      <AlertCircle className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-400">Requires: {scenario.prerequisite}</p>
                    </div>
                  </div>
                )}
                
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-2 ${scenario.isUnlocked ? 'text-gray-200' : 'text-gray-500'}`}>
                        {scenario.title}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed mb-3">
                        {scenario.description}
                      </p>
                    </div>
                    {scenario.isCompleted && (
                      <CheckCircle className="h-5 w-5 text-green-400 ml-2" />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className={getCategoryColor(scenario.category)}>
                      {scenario.category.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline" className={`border-gray-600 ${getDifficultyColor(scenario.difficulty)}`}>
                      {scenario.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{scenario.estimatedTime} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{scenario.profileTypes.join(', ')}</span>
                      </div>
                    </div>
                    {scenario.attempts > 0 && (
                      <span>Attempts: {scenario.attempts}</span>
                    )}
                  </div>

                  {scenario.bestScore && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">Best Score</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400" />
                        <span className="text-yellow-400 font-semibold">{scenario.bestScore}%</span>
                      </div>
                    </div>
                  )}

                  {scenario.isUnlocked && !scenario.isCompleted && (
                    <Button className="w-full mt-3 bg-purple-600 hover:bg-purple-700">
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Start Simulation
                    </Button>
                  )}

                  {scenario.isCompleted && (
                    <Button variant="outline" className="w-full mt-3 border-gray-600">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retry Simulation
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Results & Progress */}
      {activeView === "results" && (
        <div className="space-y-6">
          {/* Progress Overview */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-5 gap-4">
                {["conflict_resolution", "team_building", "decision_making", "change_management", "communication"].map((category) => {
                  const categoryScenarios = mockScenarios.filter(s => s.category === category);
                  const completed = categoryScenarios.filter(s => s.isCompleted).length;
                  const progress = categoryScenarios.length > 0 ? (completed / categoryScenarios.length) * 100 : 0;

                  return (
                    <div key={category} className="text-center">
                      <h4 className="font-medium text-gray-200 mb-2 capitalize">
                        {category.replace('_', ' ')}
                      </h4>
                      <div className="w-16 h-16 mx-auto mb-2 relative">
                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-gray-700"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="transparent"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-blue-400"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="transparent"
                            strokeDasharray={`${progress}, 100`}
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold text-blue-400">{Math.round(progress)}%</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400">{completed}/{categoryScenarios.length} completed</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Results */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <Award className="h-5 w-5" />
                Recent Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mockResults.length > 0 ? (
                <div className="space-y-4">
                  {mockResults.map((result) => {
                    const scenario = mockScenarios.find(s => s.id === result.scenarioId);
                    return (
                      <Card key={result.scenarioId} className="bg-gray-700/30 border-gray-600">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-200 mb-1">{scenario?.title}</h4>
                              <p className="text-xs text-gray-400 mb-2">
                                Completed {new Date(result.completedAt).toLocaleDateString()} in {result.timeSpent} minutes
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 mb-1">
                                <Star className="h-4 w-4 text-yellow-400" />
                                <span className="text-xl font-bold text-yellow-400">{result.score}%</span>
                              </div>
                              <Badge className={result.score >= 80 ? "bg-green-500/20 text-green-300" : "bg-orange-500/20 text-orange-300"}>
                                {result.score >= 80 ? "Excellence" : "Good"}
                              </Badge>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <h5 className="font-medium text-blue-400 mb-2 flex items-center gap-1">
                                <Lightbulb className="h-4 w-4" />
                                Key Learning Points
                              </h5>
                              <ul className="space-y-1">
                                {result.learningPoints.map((point, index) => (
                                  <li key={index} className="text-xs text-gray-300 flex items-start gap-2">
                                    <ChevronRight className="h-3 w-3 text-blue-400 mt-0.5 flex-shrink-0" />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h5 className="font-medium text-green-400 mb-2 flex items-center gap-1">
                                <Target className="h-4 w-4" />
                                Recommended Next
                              </h5>
                              <div className="space-y-1">
                                {result.recommendedNext.map((scenarioId) => {
                                  const nextScenario = mockScenarios.find(s => s.id === scenarioId);
                                  return nextScenario ? (
                                    <Button
                                      key={scenarioId}
                                      size="sm"
                                      variant="outline"
                                      className="w-full justify-start text-xs border-gray-600"
                                    >
                                      <PlayCircle className="h-3 w-3 mr-2" />
                                      {nextScenario.title}
                                    </Button>
                                  ) : null;
                                })}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <PlayCircle className="h-12 w-12 mx-auto mb-4 text-gray-500" />
                  <p className="text-gray-400">No simulation results yet</p>
                  <p className="text-gray-500 text-sm">Complete your first simulation to see detailed results</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
});

LeadershipSimulation.displayName = "LeadershipSimulation";
export default LeadershipSimulation;