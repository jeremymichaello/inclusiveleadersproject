import { useState, memo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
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
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import MetricsCard from "@/components/metrics-card";
import AnalyticsChart from "@/components/analytics-chart";
import LearningInsights from "@/components/learning-insights";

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
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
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
            <TabsList className="grid w-full grid-cols-4 bg-gray-800">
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
                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-yellow-400">Team Performance Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                          <Users className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                          <p className="text-2xl font-bold text-yellow-400">4</p>
                          <p className="text-sm text-gray-400">Team Members</p>
                        </div>
                        <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                          <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-400" />
                          <p className="text-2xl font-bold text-green-400">67%</p>
                          <p className="text-sm text-gray-400">Avg Progress</p>
                        </div>
                        <div className="text-center p-4 bg-gray-700/30 rounded-lg">
                          <MessageSquare className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                          <p className="text-2xl font-bold text-blue-400">23</p>
                          <p className="text-sm text-gray-400">Active Discussions</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-gray-800/50 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-blue-400">Team Collaboration Score</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center">
                          <div className="relative w-32 h-32 mx-auto mb-4">
                            <div className="absolute inset-0 rounded-full border-8 border-gray-700"></div>
                            <div 
                              className="absolute inset-0 rounded-full border-8 border-blue-400 border-t-transparent"
                              style={{ transform: "rotate(252deg)" }} // 70% of 360deg
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-2xl font-bold text-blue-400">78%</span>
                            </div>
                          </div>
                          <p className="text-gray-400">Above average team collaboration</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-green-400">Your Contribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Discussion Posts</span>
                            <span className="text-green-400 font-semibold">35% of team total</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Peer Recognition</span>
                            <span className="text-green-400 font-semibold">12 given</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Poll Participation</span>
                            <span className="text-green-400 font-semibold">100%</span>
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
                    <Link href="/">
                      <button className="themed-btn px-6 py-3 rounded-lg">
                        Return to Dashboard
                      </button>
                    </Link>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <LearningInsights insights={learningInsights} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
});

Analytics.displayName = "Analytics";
export default Analytics;