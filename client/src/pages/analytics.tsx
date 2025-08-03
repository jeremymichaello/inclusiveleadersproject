import { useState, memo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Starfield from "@/components/starfield";
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Users, 
  Target, 
  Award,
  BookOpen,
  MessageSquare,
  Calendar,
  Zap,
  Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import MetricsCard from "@/components/metrics-card";
import AnalyticsChart from "@/components/analytics-chart";
import LearningInsights from "@/components/learning-insights";
import TeamCollaborationChart from "@/components/team-collaboration-chart";
import PredictiveAnalytics from "@/components/predictive-analytics";
import SkillAssessment from "@/components/skill-assessment";

interface UserAnalytics {
  loginStreak: number;
  longestStreak: number;
  totalModulesCompleted: number;
  totalTimeSpent: number;
  reflectionEntries: number;
  peerInteractions: number;
  achievementPoints: number;
  learningVelocity: number;
  engagementScore: number;
  lastLoginDate: string;
}

interface TeamAnalytics {
  teamId: string;
  teamName: string;
  memberCount: number;
  averageProgress: number;
  totalDiscussions: number;
  totalPolls: number;
  collaborationScore: number;
}

const Analytics = memo(() => {
  const { user, isLoading } = useAuth();
  const [timeRange, setTimeRange] = useState("30d");
  const [activeTab, setActiveTab] = useState("overview");

  const { data: userAnalytics } = useQuery<UserAnalytics>({
    queryKey: ["/api/analytics/user"],
    retry: false,
  });

  const { data: userProgress = [] } = useQuery<any[]>({
    queryKey: ["/api/progress/user"],
    retry: false,
  });

  const { data: units = [] } = useQuery<any[]>({
    queryKey: ["/api/units"],
    retry: false,
  });

  const { data: teams = [] } = useQuery<any[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
  });

  const { data: teamAnalytics = [] } = useQuery<TeamAnalytics[]>({
    queryKey: ["/api/analytics/team", teams[0]?.id],
    enabled: !!teams[0]?.id,
    retry: false,
  });

  // Mock analytics data for demonstration
  const mockUserAnalytics: UserAnalytics = userAnalytics || {
    loginStreak: 7,
    longestStreak: 14,
    totalModulesCompleted: 12,
    totalTimeSpent: 720, // minutes
    reflectionEntries: 18,
    peerInteractions: 25,
    achievementPoints: 340,
    learningVelocity: 2,
    engagementScore: 85,
    lastLoginDate: new Date().toISOString()
  };

  // Generate progress over time data
  const progressData = [
    { name: "Week 1", value: 2, modules: 2, time: 120 },
    { name: "Week 2", value: 5, modules: 5, time: 300 },
    { name: "Week 3", value: 8, modules: 8, time: 480 },
    { name: "Week 4", value: 12, modules: 12, time: 720 },
  ];

  const timeSpentData = [
    { name: "Week 1", value: 120 },
    { name: "Week 2", value: 300 },
    { name: "Week 3", value: 480 },
    { name: "Week 4", value: 720 },
  ];

  // Unit completion breakdown
  const unitProgressData = [
    { name: "NORTH", value: 75, color: "#F97316" },
    { name: "EAST", value: 45, color: "#10B981" },
    { name: "SOUTH", value: 20, color: "#3B82F6" },
    { name: "WEST", value: 10, color: "#8B5CF6" },
  ];

  // Engagement breakdown
  const engagementData = [
    { name: "Module Completion", value: 40 },
    { name: "Discussions", value: 25 },
    { name: "Peer Recognition", value: 20 },
    { name: "Reflections", value: 15 },
  ];

  // Learning insights
  const learningInsights = [
    {
      id: "1",
      type: "recommendation" as const,
      title: "Focus on EAST Direction Modules",
      description: "You've completed 75% of NORTH modules but only 45% of EAST. Consider balancing your learning across all compass directions.",
      priority: "medium" as const,
      actionable: true,
      data: { timeFrame: "Next 2 weeks", modules: 3, improvement: 15 }
    },
    {
      id: "2", 
      type: "achievement" as const,
      title: "Consistent Learner Badge Unlocked",
      description: "You've maintained a 7-day learning streak! This consistency will accelerate your leadership development.",
      priority: "high" as const,
      actionable: false,
      data: { timeFrame: "Current streak" }
    },
    {
      id: "3",
      type: "collaboration" as const,
      title: "Team Discussion Leader",
      description: "You've contributed 60% more to team discussions than average. Your insights are driving team learning forward.",
      priority: "low" as const,
      actionable: false,
      data: { improvement: 60 }
    },
    {
      id: "4",
      type: "trend" as const,
      title: "Learning Velocity Increasing",
      description: "Your module completion rate has increased by 40% over the past month. You're building excellent learning momentum.",
      priority: "medium" as const,
      actionable: true,
      data: { timeFrame: "Past month", improvement: 40 }
    }
  ];

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <Starfield />
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Dashboard
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text">Learning Analytics</h1>
                <p className="text-gray-400">Track your progress and gain insights into your learning journey</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link href="/admin-analytics">
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                  <Shield className="h-4 w-4" />
                  Admin Analytics
                </button>
              </Link>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="7d">7 days</SelectItem>
                  <SelectItem value="30d">30 days</SelectItem>
                  <SelectItem value="90d">90 days</SelectItem>
                  <SelectItem value="1y">1 year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Progress Report - Key Metrics Overview */}
          <Card className="bg-gray-800/50 border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-orange-400">Your Progress Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-orange-400" />
                  <p className="text-3xl font-bold text-orange-400">{mockUserAnalytics.totalModulesCompleted}</p>
                  <p className="text-sm text-gray-300 font-medium">Modules Completed</p>
                  <p className="text-xs text-gray-400 mt-1">+3 this week</p>
                </div>
                <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                  <p className="text-3xl font-bold text-blue-400">{Math.round(mockUserAnalytics.totalTimeSpent / 60)}h</p>
                  <p className="text-sm text-gray-300 font-medium">Time Invested</p>
                  <p className="text-xs text-gray-400 mt-1">{mockUserAnalytics.totalTimeSpent} minutes total</p>
                </div>
                <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                  <div className="text-4xl mb-2">🔥</div>
                  <p className="text-3xl font-bold text-green-400">{mockUserAnalytics.loginStreak}</p>
                  <p className="text-sm text-gray-300 font-medium">Current Streak</p>
                  <p className="text-xs text-gray-400 mt-1">Best: {mockUserAnalytics.longestStreak} days</p>
                </div>
                <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                  <Award className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                  <p className="text-3xl font-bold text-purple-400">{mockUserAnalytics.achievementPoints}</p>
                  <p className="text-sm text-gray-300 font-medium">Achievement Points</p>
                  <p className="text-xs text-gray-400 mt-1">+45 this week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <MetricsCard
              title="Learning Velocity"
              value={`${mockUserAnalytics.learningVelocity}/week`}
              subtitle="modules per week"
              icon={<TrendingUp className="h-5 w-5" />}
              color="orange"
              trend={{
                direction: "up",
                value: "+0.5",
                label: "this month"
              }}
            />
            <MetricsCard
              title="Engagement Score"
              value={`${mockUserAnalytics.engagementScore}%`}
              icon={<Target className="h-5 w-5" />}
              color="purple"
              trend={{
                direction: "up",
                value: "+12%",
                label: "this month"
              }}
            />
            <MetricsCard
              title="Peer Interactions"
              value={mockUserAnalytics.peerInteractions}
              icon={<MessageSquare className="h-5 w-5" />}
              color="yellow"
              trend={{
                direction: "up",
                value: "+8",
                label: "this week"
              }}
            />
            <MetricsCard
              title="Reflection Entries"
              value={mockUserAnalytics.reflectionEntries}
              icon={<BookOpen className="h-5 w-5" />}
              color="yellow"
              trend={{
                direction: "up",
                value: "+5",
                label: "this week"
              }}
            />
          </div>
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 bg-gray-800">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Progress
              </TabsTrigger>
              <TabsTrigger value="team" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Team Analytics
              </TabsTrigger>
              <TabsTrigger value="insights" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                Insights
              </TabsTrigger>
              <TabsTrigger value="predictive" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                AI Insights
              </TabsTrigger>
              <TabsTrigger value="skills" className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                Skills
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Learning Progress Over Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={progressData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="value"
                      height={250}
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Unit Progress Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="pie"
                      data={unitProgressData}
                      title=""
                      height={250}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-orange-400">Engagement Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <AnalyticsChart 
                    type="bar"
                    data={engagementData}
                    title=""
                    height={200}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              {/* Learning Progress Report */}
              <Card className="bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 border-blue-700/50 shadow-2xl">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <BarChart3 className="h-8 w-8 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-serif gradient-text">
                        Learning Progress Report
                      </CardTitle>
                      <p className="text-blue-300 font-medium">Module completion across all compass directions</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-700/40 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-blue-500/20 rounded-lg">
                        <Target className="h-4 w-4 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-blue-200 text-sm font-medium">Comprehensive Learning Journey</p>
                        <p className="text-blue-100 text-sm font-medium">
                          Track your progress through each compass direction and module. Your learning journey is unique 
                          and builds leadership capabilities across all dimensions.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    {units.map((unit, unitIndex) => {
                      const unitProgress = userProgress.filter(p => p.module?.unitId === unit.id) || [];
                      const completedModules = unitProgress.filter(p => p.status === 'completed').length;
                      const totalModules = 8; // Each unit has 8 modules
                      const progressPercentage = Math.round((completedModules / totalModules) * 100);
                      
                      // Unit color mapping
                      const unitColors = {
                        'NORTH': { 
                          bg: 'from-red-900/20 to-orange-900/20', 
                          border: 'border-red-700/30',
                          text: 'text-red-200',
                          accent: 'text-red-400',
                          progress: 'bg-red-500',
                          icon: '🧭'
                        },
                        'EAST': { 
                          bg: 'from-yellow-900/20 to-amber-900/20', 
                          border: 'border-yellow-700/30',
                          text: 'text-yellow-200',
                          accent: 'text-yellow-400',
                          progress: 'bg-yellow-500',
                          icon: '⚡'
                        },
                        'SOUTH': { 
                          bg: 'from-green-900/20 to-emerald-900/20', 
                          border: 'border-green-700/30',
                          text: 'text-green-200',
                          accent: 'text-green-400',
                          progress: 'bg-green-500',
                          icon: '🤝'
                        },
                        'WEST': { 
                          bg: 'from-blue-900/20 to-indigo-900/20', 
                          border: 'border-blue-700/30',
                          text: 'text-blue-200',
                          accent: 'text-blue-400',
                          progress: 'bg-blue-500',
                          icon: '🎯'
                        }
                      };
                      
                      const unitColor = unitColors[unit.name as keyof typeof unitColors] || unitColors['NORTH'];
                      
                      return (
                        <div key={unit.id} className={`bg-gradient-to-br ${unitColor.bg} ${unitColor.border} border rounded-xl p-6`}>
                          <div className="flex items-center gap-3 mb-6">
                            <div className="text-2xl">{unitColor.icon}</div>
                            <div>
                              <h3 className={`text-lg font-semibold ${unitColor.text} flex items-center gap-2`}>
                                {unit.name}
                              </h3>
                              <p className={`text-sm ${unitColor.accent} font-medium`}>
                                {unit.name} • {completedModules}/{totalModules} completed
                              </p>
                            </div>
                          </div>
                          
                          {/* Overall Unit Progress Bar */}
                          <div className="mb-6">
                            <div className="flex justify-between items-center mb-2">
                              <span className={`text-sm font-medium ${unitColor.text}`}>Overall Progress</span>
                              <span className={`text-sm font-bold ${unitColor.accent}`}>{progressPercentage}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-3 shadow-inner">
                              <div 
                                className={`${unitColor.progress} h-3 rounded-full transition-all duration-500 shadow-sm`} 
                                style={{ width: `${progressPercentage}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          {/* Individual Module Progress Grid */}
                          <div>
                            <h4 className={`text-sm font-semibold ${unitColor.text} mb-3 flex items-center gap-2`}>
                              <span className="w-1.5 h-1.5 bg-current rounded-full"></span>
                              Module Progress
                            </h4>
                            <div className="grid grid-cols-4 gap-2">
                              {Array.from({ length: 8 }, (_, moduleIndex) => {
                                const moduleNumber = moduleIndex + 1;
                                const moduleId = `${unit.id}-${moduleNumber}`;
                                const moduleProgress = unitProgress.find(p => p.module?.id === moduleId);
                                const isCompleted = moduleProgress?.status === 'completed';
                                const isInProgress = moduleProgress?.status === 'in_progress';
                                const progressValue = moduleProgress?.progressPercentage || 0;
                                
                                return (
                                  <div 
                                    key={moduleIndex}
                                    className={`relative aspect-square rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-105 ${
                                      isCompleted 
                                        ? `${unitColor.progress} border-current text-white shadow-lg` 
                                        : isInProgress 
                                        ? `bg-gray-600 ${unitColor.border} ${unitColor.text} border-dashed` 
                                        : 'bg-gray-800 border-gray-600 text-gray-500'
                                    }`}
                                    title={`Module ${moduleNumber}: ${isCompleted ? 'Completed' : isInProgress ? `${progressValue}% complete` : 'Not started'}`}
                                  >
                                    {isCompleted && (
                                      <span className="absolute -top-1 -right-1 text-xs">✨</span>
                                    )}
                                    <span>{moduleNumber}</span>
                                    {isInProgress && progressValue > 0 && (
                                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 rounded-b">
                                        <div 
                                          className={`h-full ${unitColor.progress} rounded-b transition-all duration-300`}
                                          style={{ width: `${progressValue}%` }}
                                        ></div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                            
                            {/* Module Legend */}
                            <div className="mt-4 flex flex-wrap gap-3 text-xs">
                              <div className="flex items-center gap-1">
                                <div className={`w-3 h-3 ${unitColor.progress} rounded border`}></div>
                                <span className={unitColor.text}>Completed</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <div className={`w-3 h-3 bg-gray-600 rounded border-dashed ${unitColor.border} border`}></div>
                                <span className={unitColor.text}>In Progress</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-gray-800 rounded border border-gray-600"></div>
                                <span className={unitColor.text}>Not Started</span>
                              </div>
                            </div>
                          </div>
                          
                          {unit.description && (
                            <div className="mt-4 pt-4 border-t border-gray-600/30">
                              <p className={`text-sm ${unitColor.text} opacity-90 leading-relaxed`}>
                                {unit.description}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Overall Summary */}
                  <div className="mt-8 bg-gradient-to-r from-gray-800/40 to-gray-700/40 border border-gray-600/30 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-orange-400" />
                      Learning Journey Summary
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-400 mb-1">
                          {userProgress.filter(p => p.status === 'completed').length}
                        </div>
                        <p className="text-sm text-gray-300 font-medium">Modules Completed</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-400 mb-1">
                          {userProgress.filter(p => p.status === 'in_progress').length}
                        </div>
                        <p className="text-sm text-gray-300 font-medium">In Progress</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400 mb-1">
                          {Math.round((userProgress.filter(p => p.status === 'completed').length / (units.length * 8)) * 100) || 0}%
                        </div>
                        <p className="text-sm text-gray-300 font-medium">Overall Completion</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-blue-400">Weekly Module Completion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="bar"
                      data={progressData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="value"
                      colors={["#3B82F6"]}
                      height={250}
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400">Time Investment Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={timeSpentData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="value"
                      colors={["#10B981"]}
                      height={250}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-purple-400">Learning Velocity</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-purple-400 mb-2">
                      {mockUserAnalytics.learningVelocity} modules/week
                    </p>
                    <p className="text-gray-400 mb-4">Your current learning pace</p>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <p className="text-sm text-gray-300">
                        At this pace, you'll complete all available modules in approximately{" "}
                        <span className="text-orange-400 font-semibold">12 weeks</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="space-y-6">
              {teams.length > 0 ? (
                <div className="space-y-6">
                  {/* Enhanced Team Analytics Header */}
                  <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-700/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Users className="h-8 w-8 text-blue-400" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-serif gradient-text">Team Collaboration Analytics</h2>
                        <p className="text-blue-300 font-medium">Comprehensive insights into team learning dynamics and collaboration patterns</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-blue-800/30 rounded-lg">
                        <Users className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                        <p className="text-2xl font-bold text-blue-400">{teams[0]?.memberCount || 4}</p>
                        <p className="text-xs text-blue-300">Active Members</p>
                      </div>
                      <div className="text-center p-4 bg-blue-800/30 rounded-lg">
                        <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-400" />
                        <p className="text-2xl font-bold text-green-400">72%</p>
                        <p className="text-xs text-blue-300">Avg Progress</p>
                      </div>
                      <div className="text-center p-4 bg-blue-800/30 rounded-lg">
                        <MessageSquare className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                        <p className="text-2xl font-bold text-purple-400">45</p>
                        <p className="text-xs text-blue-300">Discussions</p>
                      </div>
                      <div className="text-center p-4 bg-blue-800/30 rounded-lg">
                        <Target className="h-6 w-6 mx-auto mb-2 text-orange-400" />
                        <p className="text-2xl font-bold text-orange-400">85%</p>
                        <p className="text-xs text-blue-300">Collaboration Score</p>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Team Collaboration Chart */}
                  <TeamCollaborationChart 
                    teamData={{
                      teamId: teams[0]?.id || "1",
                      teamName: teams[0]?.name || "Leadership Excellence Team",
                      memberCount: teams[0]?.memberCount || 8,
                      averageProgress: 72,
                      totalDiscussions: 45,
                      totalPolls: 12,
                      collaborationScore: 85,
                      activityTrend: [
                        { name: "Week 1", value: 15 },
                        { name: "Week 2", value: 28 },
                        { name: "Week 3", value: 42 },
                        { name: "Week 4", value: 45 },
                      ],
                      memberEngagement: [
                        { name: "Sarah", value: 95 },
                        { name: "Mike", value: 78 },
                        { name: "Lisa", value: 84 },
                        { name: "David", value: 67 },
                        { name: "Anna", value: 91 },
                      ],
                      lastActivity: "2024-08-02T10:30:00Z"
                    }}
                  />

                  {/* Individual Contribution Analysis */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border border-green-700/30">
                      <CardHeader>
                        <CardTitle className="text-green-400 flex items-center gap-2">
                          <Award className="h-5 w-5" />
                          Your Team Impact
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-green-800/30 rounded-lg">
                            <div className="flex items-center gap-2">
                              <MessageSquare className="h-4 w-4 text-green-400" />
                              <span className="text-gray-300">Discussion Leadership</span>
                            </div>
                            <span className="text-green-400 font-semibold">35% of posts</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-800/30 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-green-400" />
                              <span className="text-gray-300">Peer Recognition</span>
                            </div>
                            <span className="text-green-400 font-semibold">12 given, 8 received</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-800/30 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Target className="h-4 w-4 text-green-400" />
                              <span className="text-gray-300">Poll Participation</span>
                            </div>
                            <span className="text-green-400 font-semibold">100% active</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-800/30 rounded-lg">
                            <div className="flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-green-400" />
                              <span className="text-gray-300">Learning Support</span>
                            </div>
                            <span className="text-green-400 font-semibold">6 members helped</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-700/30">
                      <CardHeader>
                        <CardTitle className="text-purple-400 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5" />
                          Team Learning Momentum
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-3 bg-purple-800/30 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-300 text-sm">Weekly Progress Rate</span>
                              <span className="text-purple-400 font-semibold">+18%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div className="bg-purple-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                            </div>
                          </div>
                          
                          <div className="p-3 bg-purple-800/30 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-300 text-sm">Team Engagement</span>
                              <span className="text-purple-400 font-semibold">85%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div className="bg-purple-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                            </div>
                          </div>
                          
                          <div className="p-3 bg-purple-800/30 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-300 text-sm">Collaboration Quality</span>
                              <span className="text-purple-400 font-semibold">Excellent</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div className="bg-purple-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                            </div>
                          </div>
                          
                          <div className="text-center p-3 bg-gradient-to-r from-purple-800/40 to-pink-800/40 rounded-lg">
                            <p className="text-purple-200 text-sm font-medium">
                              🚀 Your team is in the <span className="text-purple-100 font-semibold">top 15%</span> of all learning teams!
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ) : (
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardContent className="p-12 text-center">
                    <Users className="h-16 w-16 mx-auto mb-4 text-gray-500" />
                    <h3 className="text-xl font-semibold text-gray-300 mb-2">No Team Analytics</h3>
                    <p className="text-gray-400 mb-6">
                      Join a team to unlock collaborative learning analytics and insights.
                    </p>
                    <Link href="/team">
                      <button className="themed-btn px-6 py-3 rounded-lg">
                        Join a Team
                      </button>
                    </Link>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <LearningInsights insights={learningInsights} />
            </TabsContent>

            <TabsContent value="predictive" className="space-y-6">
              <PredictiveAnalytics userId={user?.id || 'user'} teamId={teams[0]?.id} />
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <SkillAssessment 
                unitId="north" 
                onComplete={(results) => {
                  console.log('Skill assessment completed:', results);
                  // Could integrate with backend to save results
                }} 
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
});

Analytics.displayName = "Analytics";
export default Analytics;