import { useState, memo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Brain, 
  Zap, 
  Target, 
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Users,
  BookOpen,
  Award,
  Clock,
  Eye,
  Settings,
  Sparkles,
  Bot,
  Cpu,
  BarChart3,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import AnalyticsChart from "@/components/analytics-chart";

interface PredictiveInsight {
  id: string;
  type: "risk_alert" | "opportunity" | "recommendation" | "prediction";
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  confidence: number;
  impact: "high" | "medium" | "low";
  timeframe: string;
  actionable: boolean;
  suggestedActions?: string[];
  data?: any;
}

interface LearningPathOptimization {
  userId: string;
  currentPath: string[];
  optimizedPath: string[];
  reasonsForChange: string[];
  expectedImprovement: number;
  timeToCompletion: number;
  difficultyAdjustment: "increase" | "decrease" | "maintain";
}

interface RiskAssessment {
  userId: string;
  userName: string;
  riskLevel: "critical" | "high" | "medium" | "low";
  riskFactors: string[];
  interventionSuggestions: string[];
  predictedOutcome: string;
  confidence: number;
}

interface AIRecommendation {
  id: string;
  category: "learning_path" | "content" | "collaboration" | "engagement" | "skill_gap";
  title: string;
  description: string;
  reasoning: string;
  expectedBenefit: string;
  implementation: string;
  priority: number;
  confidence: number;
}

const AIAnalytics = memo(() => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("insights");
  const [selectedTimeframe, setSelectedTimeframe] = useState("30d");

  const { data: predictiveInsights = [] } = useQuery<PredictiveInsight[]>({
    queryKey: ["/api/ai/predictive-insights"],
    retry: false,
  });

  const { data: learningOptimization } = useQuery<LearningPathOptimization>({
    queryKey: ["/api/ai/learning-optimization"],
    retry: false,
  });

  const { data: riskAssessments = [] } = useQuery<RiskAssessment[]>({
    queryKey: ["/api/ai/risk-assessments"],
    retry: false,
  });

  const { data: aiRecommendations = [] } = useQuery<AIRecommendation[]>({
    queryKey: ["/api/ai/recommendations"],
    retry: false,
  });

  // Mock AI analytics data
  const mockPredictiveInsights: PredictiveInsight[] = predictiveInsights.length > 0 ? predictiveInsights : [
    {
      id: "1",
      type: "risk_alert",
      priority: "critical",
      title: "Learner Disengagement Risk Detected",
      description: "3 team members show declining engagement patterns. Without intervention, 67% likelihood of dropping out within 2 weeks.",
      confidence: 89,
      impact: "high",
      timeframe: "2 weeks",
      actionable: true,
      suggestedActions: [
        "Schedule 1-on-1 check-ins with at-risk learners",
        "Adjust learning path difficulty",
        "Increase peer collaboration opportunities"
      ],
      data: { affectedLearners: 3, riskScore: 67 }
    },
    {
      id: "2",
      type: "opportunity",
      priority: "high",
      title: "Accelerated Learning Potential Identified",
      description: "Based on current progress patterns, you can complete EAST direction modules 40% faster by adjusting your learning schedule.",
      confidence: 92,
      impact: "medium",
      timeframe: "3 weeks",
      actionable: true,
      suggestedActions: [
        "Shift focus to EAST modules during peak learning hours",
        "Use spaced repetition for complex concepts",
        "Join advanced discussion groups"
      ],
      data: { timeReduction: 40, modulesAffected: 6 }
    },
    {
      id: "3",
      type: "prediction",
      priority: "medium",
      title: "Team Performance Forecast",
      description: "Current collaboration trends predict your team will achieve 'Excellent' status by month-end with 85% confidence.",
      confidence: 85,
      impact: "medium",
      timeframe: "1 month",
      actionable: false,
      data: { currentScore: 78, predictedScore: 92 }
    },
    {
      id: "4",
      type: "recommendation",
      priority: "high",
      title: "Optimal Learning Window Detected",
      description: "AI analysis shows you learn 60% more effectively between 9-11 AM. Consider scheduling complex modules during this time.",
      confidence: 94,
      impact: "high",
      timeframe: "Ongoing",
      actionable: true,
      suggestedActions: [
        "Reschedule challenging modules to morning hours",
        "Use afternoon for collaborative activities",
        "Set up smart notifications for optimal learning times"
      ],
      data: { effectivenessIncrease: 60, optimalHours: "9-11 AM" }
    }
  ];

  const mockLearningOptimization: LearningPathOptimization = learningOptimization || {
    userId: (user as any)?.id || "1",
    currentPath: ["NORTH-1", "NORTH-2", "EAST-1", "SOUTH-1", "WEST-1"],
    optimizedPath: ["NORTH-1", "EAST-1", "NORTH-2", "SOUTH-1", "WEST-1"],
    reasonsForChange: [
      "EAST-1 concepts build foundation for advanced NORTH topics",
      "Your learning style benefits from alternating analytical and creative modules",
      "Peer collaboration opportunities align better with suggested sequence"
    ],
    expectedImprovement: 35,
    timeToCompletion: 6,
    difficultyAdjustment: "maintain"
  };

  const mockRiskAssessments: RiskAssessment[] = riskAssessments.length > 0 ? riskAssessments : [
    {
      userId: "1",
      userName: "David Rodriguez",
      riskLevel: "critical",
      riskFactors: [
        "50% decrease in login frequency over past 2 weeks",
        "No discussion participation in 10 days",
        "Module completion rate 75% below team average",
        "Missed last 3 team collaboration sessions"
      ],
      interventionSuggestions: [
        "Immediate 1-on-1 coaching session",
        "Adjust learning path to reduce cognitive load",
        "Pair with high-performing peer mentor",
        "Consider extended deadline accommodation"
      ],
      predictedOutcome: "High probability of program discontinuation without intervention",
      confidence: 87
    },
    {
      userId: "2",
      userName: "Lisa Chen",
      riskLevel: "medium",
      riskFactors: [
        "Struggling with SOUTH direction concepts (3 failed attempts)",
        "Learning velocity 25% below optimal",
        "Limited peer interaction in team discussions"
      ],
      interventionSuggestions: [
        "Provide additional SOUTH direction resources",
        "Connect with subject matter expert for guidance",
        "Encourage participation in study groups"
      ],
      predictedOutcome: "Will likely succeed with moderate support",
      confidence: 73
    }
  ];

  const mockAIRecommendations: AIRecommendation[] = aiRecommendations.length > 0 ? aiRecommendations : [
    {
      id: "1",
      category: "learning_path",
      title: "Personalized Module Sequencing",
      description: "Reorder your remaining modules based on concept dependencies and your learning patterns",
      reasoning: "Analysis of your completion times and comprehension scores reveals you grasp analytical concepts faster when introduced before creative modules",
      expectedBenefit: "35% reduction in learning time, 28% improvement in retention",
      implementation: "Auto-adjust module order in your dashboard",
      priority: 1,
      confidence: 92
    },
    {
      id: "2",
      category: "collaboration",
      title: "Optimal Team Pairing",
      description: "Join discussions with Sarah J. and Michael K. for maximum learning synergy",
      reasoning: "Complementary learning styles and knowledge gaps create ideal collaborative learning environment",
      expectedBenefit: "45% increase in discussion engagement, deeper concept understanding",
      implementation: "Smart notifications when optimal team members are online",
      priority: 2,
      confidence: 87
    },
    {
      id: "3",
      category: "skill_gap",
      title: "Targeted Skill Development",
      description: "Focus on 'Emotional Intelligence' concepts to strengthen your leadership profile",
      reasoning: "Your STAR Compass assessment indicates high analytical skills but developing emotional intelligence would create more balanced leadership approach",
      expectedBenefit: "25% improvement in overall leadership effectiveness score",
      implementation: "Additional EI-focused content and practice scenarios",
      priority: 3,
      confidence: 81
    }
  ];

  // AI Performance Metrics
  const aiMetrics = {
    predictionAccuracy: 89,
    recommendationSuccess: 76,
    riskIdentificationRate: 94,
    learningPathOptimization: 82,
    totalInsightsGenerated: 247,
    actionableRecommendations: 89
  };

  // Prediction trends data
  const predictionTrendsData = [
    { name: "Week 1", accuracy: 85, insights: 12, value: 85 },
    { name: "Week 2", accuracy: 87, insights: 15, value: 87 },
    { name: "Week 3", accuracy: 89, insights: 18, value: 89 },
    { name: "Week 4", accuracy: 91, insights: 22, value: 91 },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "risk_alert":
        return <AlertTriangle className="h-5 w-5 text-red-400" />;
      case "opportunity":
        return <Sparkles className="h-5 w-5 text-green-400" />;
      case "prediction":
        return <Cpu className="h-5 w-5 text-blue-400" />;
      case "recommendation":
        return <Lightbulb className="h-5 w-5 text-yellow-400" />;
      default:
        return <Brain className="h-5 w-5 text-purple-400" />;
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/admin-analytics">
                <button className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Admin Analytics
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Brain className="h-8 w-8 text-purple-400" />
                  AI Learning Intelligence
                </h1>
                <p className="text-gray-400">Advanced predictive analytics and intelligent learning optimization</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link href="/realtime-analytics">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                  <Activity className="h-4 w-4" />
                  Real-time Analytics
                </button>
              </Link>
              <div className="flex items-center gap-2 px-3 py-2 bg-purple-900/30 rounded-lg border border-purple-700/30">
                <Bot className="h-4 w-4 text-purple-400" />
                <span className="text-purple-300 text-sm font-medium">AI Engine Active</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* AI Performance Overview */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <div className="text-center p-4 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30 rounded-lg">
              <Cpu className="h-6 w-6 mx-auto mb-2 text-purple-400" />
              <p className="text-2xl font-bold text-purple-400">{aiMetrics.predictionAccuracy}%</p>
              <p className="text-xs text-purple-300">Prediction Accuracy</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-blue-400" />
              <p className="text-2xl font-bold text-blue-400">{aiMetrics.recommendationSuccess}%</p>
              <p className="text-xs text-blue-300">Recommendation Success</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-red-900/30 to-pink-900/30 border border-red-700/30 rounded-lg">
              <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-red-400" />
              <p className="text-2xl font-bold text-red-400">{aiMetrics.riskIdentificationRate}%</p>
              <p className="text-xs text-red-300">Risk Detection</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30 rounded-lg">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-400" />
              <p className="text-2xl font-bold text-green-400">{aiMetrics.learningPathOptimization}%</p>
              <p className="text-xs text-green-300">Path Optimization</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30 rounded-lg">
              <Lightbulb className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
              <p className="text-2xl font-bold text-yellow-400">{aiMetrics.totalInsightsGenerated}</p>
              <p className="text-xs text-yellow-300">Total Insights</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/30 rounded-lg">
              <Zap className="h-6 w-6 mx-auto mb-2 text-orange-400" />
              <p className="text-2xl font-bold text-orange-400">{aiMetrics.actionableRecommendations}%</p>
              <p className="text-xs text-orange-300">Actionable Items</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Analytics Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gray-800">
              <TabsTrigger value="insights" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Predictive Insights
              </TabsTrigger>
              <TabsTrigger value="optimization" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                Path Optimization
              </TabsTrigger>
              <TabsTrigger value="risk" className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Risk Assessment
              </TabsTrigger>
              <TabsTrigger value="recommendations" className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                AI Recommendations
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                AI Performance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid gap-4">
                {mockPredictiveInsights.map((insight) => (
                  <Card key={insight.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          {getTypeIcon(insight.type)}
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{insight.title}</h3>
                            <p className="text-sm text-gray-400 capitalize">{insight.type.replace('_', ' ')}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(insight.priority)}>
                            {insight.priority}
                          </Badge>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Confidence</p>
                            <p className="text-lg font-bold text-purple-400">{insight.confidence}%</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 leading-relaxed mb-4">
                        {insight.description}
                      </p>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-xs text-gray-400 mb-1">Impact Level</p>
                          <p className="text-sm font-semibold text-gray-200 capitalize">{insight.impact}</p>
                        </div>
                        <div className="p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-xs text-gray-400 mb-1">Timeframe</p>
                          <p className="text-sm font-semibold text-gray-200">{insight.timeframe}</p>
                        </div>
                        <div className="p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-xs text-gray-400 mb-1">Status</p>
                          <p className="text-sm font-semibold text-gray-200">
                            {insight.actionable ? "Actionable" : "Informational"}
                          </p>
                        </div>
                      </div>

                      {insight.suggestedActions && (
                        <div className="border-t border-gray-700 pt-4">
                          <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <Zap className="h-4 w-4 text-orange-400" />
                            Suggested Actions
                          </h4>
                          <div className="grid gap-2">
                            {insight.suggestedActions.map((action, index) => (
                              <div key={index} className="flex items-center gap-3 p-2 bg-orange-900/20 border border-orange-700/30 rounded-lg">
                                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                                <span className="text-sm text-gray-200">{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="optimization" className="space-y-6">
              <Card className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border border-green-700/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <Target className="h-6 w-6" />
                    Personalized Learning Path Optimization
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-green-800/30 rounded-lg">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-400" />
                      <p className="text-2xl font-bold text-green-400">{mockLearningOptimization.expectedImprovement}%</p>
                      <p className="text-sm text-green-300">Expected Improvement</p>
                    </div>
                    <div className="text-center p-4 bg-green-800/30 rounded-lg">
                      <Clock className="h-8 w-8 mx-auto mb-2 text-green-400" />
                      <p className="text-2xl font-bold text-green-400">{mockLearningOptimization.timeToCompletion}</p>
                      <p className="text-sm text-green-300">Weeks to Complete</p>
                    </div>
                    <div className="text-center p-4 bg-green-800/30 rounded-lg">
                      <BookOpen className="h-8 w-8 mx-auto mb-2 text-green-400" />
                      <p className="text-2xl font-bold text-green-400">{mockLearningOptimization.optimizedPath.length}</p>
                      <p className="text-sm text-green-300">Modules Optimized</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-200 mb-3">Current Path</h4>
                      <div className="space-y-2">
                        {mockLearningOptimization.currentPath.map((module, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg">
                            <span className="text-sm font-medium text-gray-400">{index + 1}</span>
                            <span className="text-gray-200">{module}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-green-300 mb-3">Optimized Path</h4>
                      <div className="space-y-2">
                        {mockLearningOptimization.optimizedPath.map((module, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-green-800/30 border border-green-700/30 rounded-lg">
                            <span className="text-sm font-medium text-green-400">{index + 1}</span>
                            <span className="text-green-100">{module}</span>
                            {mockLearningOptimization.currentPath[index] !== module && (
                              <Badge className="bg-green-600/20 text-green-300 border-green-500/30 text-xs">
                                Optimized
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-green-700/30 pt-6">
                    <h4 className="text-lg font-semibold text-green-300 mb-3">AI Reasoning</h4>
                    <div className="space-y-3">
                      {mockLearningOptimization.reasonsForChange.map((reason, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-800/20 rounded-lg">
                          <Brain className="h-5 w-5 text-green-400 mt-0.5" />
                          <span className="text-green-100 text-sm">{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                      <Zap className="h-4 w-4 mr-2" />
                      Apply Optimized Learning Path
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="risk" className="space-y-6">
              <div className="grid gap-6">
                {mockRiskAssessments.map((assessment, index) => (
                  <Card key={index} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-400 rounded-full flex items-center justify-center">
                            <span className="text-lg font-bold text-gray-900">
                              {assessment.userName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{assessment.userName}</h3>
                            <p className="text-sm text-gray-400">Risk Assessment Analysis</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge className={getPriorityColor(assessment.riskLevel)}>
                            {assessment.riskLevel} Risk
                          </Badge>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Confidence</p>
                            <p className="text-lg font-bold text-red-400">{assessment.confidence}%</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold text-red-300 mb-3 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" />
                            Risk Factors Identified
                          </h4>
                          <div className="space-y-2">
                            {assessment.riskFactors.map((factor, index) => (
                              <div key={index} className="flex items-start gap-3 p-2 bg-red-900/20 border border-red-700/30 rounded-lg">
                                <div className="w-2 h-2 bg-red-400 rounded-full mt-2"></div>
                                <span className="text-sm text-gray-200">{factor}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-green-300 mb-3 flex items-center gap-2">
                            <Lightbulb className="h-4 w-4" />
                            Intervention Suggestions
                          </h4>
                          <div className="space-y-2">
                            {assessment.interventionSuggestions.map((suggestion, index) => (
                              <div key={index} className="flex items-start gap-3 p-2 bg-green-900/20 border border-green-700/30 rounded-lg">
                                <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                                <span className="text-sm text-gray-200">{suggestion}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-700 pt-4 mt-6">
                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Predicted Outcome</h4>
                        <p className="text-gray-200 bg-gray-700/30 p-3 rounded-lg">{assessment.predictedOutcome}</p>
                      </div>

                      <div className="flex justify-end mt-4">
                        <Button className="bg-red-600 hover:bg-red-700 text-white">
                          <Eye className="h-4 w-4 mr-2" />
                          Create Intervention Plan
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="recommendations" className="space-y-6">
              <div className="grid gap-4">
                {mockAIRecommendations.map((recommendation) => (
                  <Card key={recommendation.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-yellow-500/20 rounded-lg">
                            <Lightbulb className="h-6 w-6 text-yellow-400" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{recommendation.title}</h3>
                            <p className="text-sm text-gray-400 capitalize">{recommendation.category.replace('_', ' ')}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Priority</p>
                            <p className="text-lg font-bold text-yellow-400">#{recommendation.priority}</p>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-sm text-gray-400">Confidence</p>
                            <p className="text-lg font-bold text-yellow-400">{recommendation.confidence}%</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 leading-relaxed mb-4">
                        {recommendation.description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="p-4 bg-blue-900/20 border border-blue-700/30 rounded-lg">
                          <h4 className="text-sm font-semibold text-blue-300 mb-2">AI Reasoning</h4>
                          <p className="text-sm text-blue-100">{recommendation.reasoning}</p>
                        </div>
                        <div className="p-4 bg-green-900/20 border border-green-700/30 rounded-lg">
                          <h4 className="text-sm font-semibold text-green-300 mb-2">Expected Benefit</h4>
                          <p className="text-sm text-green-100">{recommendation.expectedBenefit}</p>
                        </div>
                      </div>

                      <div className="border-t border-gray-700 pt-4">
                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Implementation</h4>
                        <p className="text-gray-200 bg-gray-700/30 p-3 rounded-lg">{recommendation.implementation}</p>
                      </div>

                      <div className="flex justify-end mt-4">
                        <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                          <Zap className="h-4 w-4 mr-2" />
                          Implement Recommendation
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-purple-400">AI Prediction Accuracy Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={predictionTrendsData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="accuracy"
                      height={250}
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-purple-400">AI Engine Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Learning Path Optimization</span>
                        <div className="flex items-center gap-3">
                          <Progress value={aiMetrics.learningPathOptimization} className="w-32" />
                          <span className="text-purple-400 font-semibold">{aiMetrics.learningPathOptimization}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Risk Detection Accuracy</span>
                        <div className="flex items-center gap-3">
                          <Progress value={aiMetrics.riskIdentificationRate} className="w-32" />
                          <span className="text-purple-400 font-semibold">{aiMetrics.riskIdentificationRate}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Recommendation Success</span>
                        <div className="flex items-center gap-3">
                          <Progress value={aiMetrics.recommendationSuccess} className="w-32" />
                          <span className="text-purple-400 font-semibold">{aiMetrics.recommendationSuccess}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Prediction Accuracy</span>
                        <div className="flex items-center gap-3">
                          <Progress value={aiMetrics.predictionAccuracy} className="w-32" />
                          <span className="text-purple-400 font-semibold">{aiMetrics.predictionAccuracy}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border border-purple-700/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">AI System Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-purple-800/30 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-300">Learning Engine</span>
                      </div>
                      <p className="text-green-400 font-semibold">Active</p>
                    </div>
                    <div className="text-center p-4 bg-purple-800/30 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-300">Risk Monitor</span>
                      </div>
                      <p className="text-green-400 font-semibold">Active</p>
                    </div>
                    <div className="text-center p-4 bg-purple-800/30 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-300">Path Optimizer</span>
                      </div>
                      <p className="text-green-400 font-semibold">Active</p>
                    </div>
                    <div className="text-center p-4 bg-purple-800/30 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-300">Insights Engine</span>
                      </div>
                      <p className="text-green-400 font-semibold">Active</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
});

AIAnalytics.displayName = "AIAnalytics";
export default AIAnalytics;