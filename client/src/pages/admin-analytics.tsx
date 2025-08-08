import { useState, memo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Award,
  BookOpen,
  MessageSquare,
  Calendar,
  Download,
  Filter,
  Eye,
  Settings,
  Shield,
  Clock,
  Brain
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MetricsCard from "@/components/metrics-card";
import AnalyticsChart from "@/components/analytics-chart";

interface TeamOverview {
  id: string;
  name: string;
  memberCount: number;
  averageProgress: number;
  averageEngagement: number;
  totalDiscussions: number;
  totalPolls: number;
  lastActivity: string;
  status: "active" | "inactive" | "at-risk" | "good";
}

interface SystemMetrics {
  totalUsers: number;
  activeUsers: number;
  totalTeams: number;
  moduleCompletions: number;
  averageSessionDuration: number;
  platformEngagement: number;
  growthRate: number;
}

interface LearnerAnalytics {
  id: string;
  name: string;
  email: string;
  progress: number;
  lastLogin: string;
  modulesCompleted: number;
  timeSpent: number;
  engagementScore: number;
  teamName?: string;
  status: "excellent" | "good" | "needs-attention" | "at-risk";
}

const AdminAnalytics = memo(() => {
  const { user, isLoading } = useAuth();
  const [timeRange, setTimeRange] = useState("30d");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTeam, setSelectedTeam] = useState("all");

  const { data: systemMetrics } = useQuery<SystemMetrics>({
    queryKey: ["/api/admin/metrics"],
    retry: false,
  });

  const { data: teamsOverview = [] } = useQuery<TeamOverview[]>({
    queryKey: ["/api/admin/teams"],
    retry: false,
  });

  const { data: learnerAnalytics = [] } = useQuery<LearnerAnalytics[]>({
    queryKey: ["/api/admin/learners"],
    retry: false,
  });

  // Mock data for demonstration
  const mockSystemMetrics: SystemMetrics = systemMetrics || {
    totalUsers: 124,
    activeUsers: 89,
    totalTeams: 18,
    moduleCompletions: 562,
    averageSessionDuration: 34, // minutes
    platformEngagement: 78,
    growthRate: 15
  };

  const mockTeamsOverview: TeamOverview[] = teamsOverview.length > 0 ? teamsOverview : [
    {
      id: "1",
      name: "Leadership Excellence Team",
      memberCount: 8,
      averageProgress: 72,
      averageEngagement: 85,
      totalDiscussions: 45,
      totalPolls: 12,
      lastActivity: "2024-08-02T10:30:00Z",
      status: "active"
    },
    {
      id: "2", 
      name: "Innovation Leaders",
      memberCount: 6,
      averageProgress: 45,
      averageEngagement: 68,
      totalDiscussions: 28,
      totalPolls: 8,
      lastActivity: "2024-08-01T14:15:00Z",
      status: "good"
    },
    {
      id: "3",
      name: "Executive Development",
      memberCount: 12,
      averageProgress: 28,
      averageEngagement: 52,
      totalDiscussions: 15,
      totalPolls: 3,
      lastActivity: "2024-07-30T09:45:00Z",
      status: "at-risk"
    }
  ];

  const mockLearnerAnalytics: LearnerAnalytics[] = learnerAnalytics.length > 0 ? learnerAnalytics : [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.j@company.com",
      progress: 89,
      lastLogin: "2024-08-02T08:30:00Z",
      modulesCompleted: 12,
      timeSpent: 780,
      engagementScore: 92,
      teamName: "Leadership Excellence Team",
      status: "excellent"
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "m.chen@company.com", 
      progress: 67,
      lastLogin: "2024-08-01T16:20:00Z",
      modulesCompleted: 8,
      timeSpent: 520,
      engagementScore: 78,
      teamName: "Innovation Leaders",
      status: "good"
    },
    {
      id: "3",
      name: "David Rodriguez",
      email: "d.rodriguez@company.com",
      progress: 23,
      lastLogin: "2024-07-28T11:45:00Z",
      modulesCompleted: 3,
      timeSpent: 180,
      engagementScore: 45,
      teamName: "Executive Development",
      status: "at-risk"
    }
  ];

  // Platform usage data
  const platformUsageData = [
    { name: "Week 1", users: 67, sessions: 124, completions: 89, value: 67 },
    { name: "Week 2", users: 73, sessions: 142, completions: 96, value: 73 },
    { name: "Week 3", users: 81, sessions: 156, completions: 112, value: 81 },
    { name: "Week 4", users: 89, sessions: 178, completions: 135, value: 89 },
  ];

  // Team performance comparison
  const teamPerformanceData = mockTeamsOverview.map(team => ({
    name: team.name.split(' ')[0], // Shorten names
    progress: team.averageProgress,
    engagement: team.averageEngagement,
    value: team.averageProgress
  }));

  // Module completion trends
  const moduleCompletionData = [
    { name: "NORTH", completed: 145, inProgress: 67, value: 145 },
    { name: "EAST", completed: 132, inProgress: 89, value: 132 },
    { name: "SOUTH", completed: 98, inProgress: 134, value: 98 },
    { name: "WEST", completed: 87, inProgress: 156, value: 87 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
      case "active":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "good":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "needs-attention":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "at-risk":
      case "inactive":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-auto custom-vertical-scrollbar bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/analytics">
                <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Analytics
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Shield className="h-8 w-8 text-orange-400" />
                  Administrative Analytics
                </h1>
                <p className="text-gray-400">System-wide insights and team management dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link href="/ai-analytics">
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                  <Brain className="h-4 w-4" />
                  AI Analytics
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
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* System Metrics Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
            <MetricsCard
              title="Total Users"
              value={mockSystemMetrics.totalUsers}
              icon={<Users className="h-5 w-5" />}
              color="purple"
              trend={{
                direction: "up",
                value: "+12",
                label: "this month"
              }}
            />
            <MetricsCard
              title="Active Users"
              value={mockSystemMetrics.activeUsers}
              subtitle={`${Math.round((mockSystemMetrics.activeUsers/mockSystemMetrics.totalUsers)*100)}% of total`}
              icon={<TrendingUp className="h-5 w-5" />}
              color="green"
              trend={{
                direction: "up",
                value: "+8%",
                label: "engagement"
              }}
            />
            <MetricsCard
              title="Teams"
              value={mockSystemMetrics.totalTeams}
              icon={<Users className="h-5 w-5" />}
              color="blue"
              trend={{
                direction: "up",
                value: "+3",
                label: "new teams"
              }}
            />
            <MetricsCard
              title="Completions"
              value={mockSystemMetrics.moduleCompletions}
              icon={<Award className="h-5 w-5" />}
              color="orange"
              trend={{
                direction: "up",
                value: "+89",
                label: "this month"
              }}
            />
            <MetricsCard
              title="Avg Session"
              value={`${mockSystemMetrics.averageSessionDuration}m`}
              icon={<Clock className="h-5 w-5" />}
              color="yellow"
              trend={{
                direction: "up",
                value: "+5m",
                label: "longer"
              }}
            />
            <MetricsCard
              title="Engagement"
              value={`${mockSystemMetrics.platformEngagement}%`}
              icon={<Target className="h-5 w-5" />}
              color="purple"
              trend={{
                direction: "up",
                value: "+12%",
                label: "vs last month"
              }}
            />
            <MetricsCard
              title="Growth Rate"
              value={`${mockSystemMetrics.growthRate}%`}
              icon={<TrendingUp className="h-5 w-5" />}
              color="green"
              trend={{
                direction: "up",
                value: "+3%",
                label: "monthly"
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
                Platform Overview
              </TabsTrigger>
              <TabsTrigger value="teams" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Team Management
              </TabsTrigger>
              <TabsTrigger value="learners" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Learner Analytics  
              </TabsTrigger>
              <TabsTrigger value="reports" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Reports & Export
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Platform Usage Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={platformUsageData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="users"
                      height={250}
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Module Completion by Unit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="bar"
                      data={moduleCompletionData}
                      title=""
                      height={250}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-orange-400">Team Performance Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <AnalyticsChart 
                    type="bar"
                    data={teamPerformanceData}
                    title=""
                    height={200}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="teams" className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-200">Team Management Dashboard</h2>
                <div className="flex items-center gap-3">
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger className="w-48 bg-gray-800 border-gray-700 text-gray-300">
                      <SelectValue placeholder="Filter by team" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="all">All Teams</SelectItem>
                      {mockTeamsOverview.map(team => (
                        <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4">
                {mockTeamsOverview.map((team) => (
                  <Card key={team.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{team.name}</h3>
                            <p className="text-sm text-gray-400">{team.memberCount} members</p>
                          </div>
                          <Badge className={getStatusColor(team.status)}>
                            {team.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="border-gray-600 text-gray-300">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-600 text-gray-300">
                            <Settings className="h-4 w-4 mr-2" />
                            Manage
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-blue-400">{team.averageProgress}%</p>
                          <p className="text-xs text-gray-400">Avg Progress</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-green-400">{team.averageEngagement}%</p>
                          <p className="text-xs text-gray-400">Engagement</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-purple-400">{team.totalDiscussions}</p>
                          <p className="text-xs text-gray-400">Discussions</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-yellow-400">{team.totalPolls}</p>
                          <p className="text-xs text-gray-400">Polls Created</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-sm font-bold text-gray-300">
                            {new Date(team.lastActivity).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-gray-400">Last Activity</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="learners" className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-200">Individual Learner Analytics</h2>
                <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter Learners
                </Button>
              </div>

              <div className="grid gap-4">
                {mockLearnerAnalytics.map((learner) => (
                  <Card key={learner.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
                            <span className="text-lg font-bold text-gray-900">
                              {learner.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{learner.name}</h3>
                            <p className="text-sm text-gray-400">{learner.email}</p>
                            {learner.teamName && (
                              <p className="text-xs text-blue-300">{learner.teamName}</p>
                            )}
                          </div>
                          <Badge className={getStatusColor(learner.status)}>
                            {learner.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="border-gray-600 text-gray-300">
                            <Eye className="h-4 w-4 mr-2" />
                            View Profile
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-blue-400">{learner.progress}%</p>
                          <p className="text-xs text-gray-400">Progress</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-green-400">{learner.modulesCompleted}</p>
                          <p className="text-xs text-gray-400">Modules</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-purple-400">{Math.round(learner.timeSpent / 60)}h</p>
                          <p className="text-xs text-gray-400">Time Spent</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-2xl font-bold text-yellow-400">{learner.engagementScore}%</p>
                          <p className="text-xs text-gray-400">Engagement</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-sm font-bold text-gray-300">
                            {new Date(learner.lastLogin).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-gray-400">Last Login</p>
                        </div>
                        <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                          <div className="w-full bg-gray-600 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${learner.progress}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-400 mt-1">Overall</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Platform Reports</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-200">User Engagement Report</h4>
                        <p className="text-sm text-gray-400">Comprehensive user activity and engagement metrics</p>
                      </div>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-200">Learning Progress Report</h4>
                        <p className="text-sm text-gray-400">Module completion and progress tracking</p>
                      </div>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-200">Team Analytics Report</h4>
                        <p className="text-sm text-gray-400">Team performance and collaboration insights</p>
                      </div>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export Excel
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400">Custom Reports</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-gray-700/30 rounded-lg">
                      <h4 className="font-semibold text-gray-200 mb-3">Generate Custom Report</h4>
                      <div className="space-y-3">
                        <Select>
                          <SelectTrigger className="bg-gray-800 border-gray-700">
                            <SelectValue placeholder="Select report type" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            <SelectItem value="progress">Progress Report</SelectItem>
                            <SelectItem value="engagement">Engagement Report</SelectItem>
                            <SelectItem value="team">Team Report</SelectItem>
                            <SelectItem value="custom">Custom Query</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Select>
                          <SelectTrigger className="bg-gray-800 border-gray-700">
                            <SelectValue placeholder="Time range" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            <SelectItem value="7d">Last 7 days</SelectItem>
                            <SelectItem value="30d">Last 30 days</SelectItem>
                            <SelectItem value="90d">Last 90 days</SelectItem>
                            <SelectItem value="custom">Custom Range</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Button className="w-full bg-orange-600 hover:bg-orange-700">
                          Generate Report
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
});

AdminAnalytics.displayName = "AdminAnalytics";
export default AdminAnalytics;