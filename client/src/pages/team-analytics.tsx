import { useState, memo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Users, 
  TrendingUp, 
  Target, 
  MessageSquare,
  Calendar,
  Award,
  AlertTriangle,
  Zap,
  BookOpen,
  Clock,
  BarChart3,
  Activity,
  UserCheck,
  UserX,
  Star,
  Trophy,
  GitBranch,
  Network,
  Layers,
  Filter,
  Download,
  Settings,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AnalyticsChart from "@/components/analytics-chart";
import TeamCollaborationChart from "@/components/team-collaboration-chart";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "leader" | "member" | "admin";
  joinDate: string;
  lastActive: string;
  progress: number;
  completedModules: number;
  totalModules: number;
  engagementScore: number;
  collaborationRating: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  strengths: string[];
  growthAreas: string[];
}

interface TeamPerformanceMetrics {
  teamId: string;
  teamName: string;
  memberCount: number;
  averageProgress: number;
  totalCollaborations: number;
  averageEngagement: number;
  completionRate: number;
  retentionRate: number;
  satisfactionScore: number;
  productivityIndex: number;
  knowledgeSharing: number;
  peerSupport: number;
}

interface CollaborationPattern {
  id: string;
  type: "discussion" | "peer_review" | "study_group" | "project" | "mentoring";
  participants: string[];
  frequency: number;
  effectiveness: number;
  duration: number;
  outcomes: string[];
}

interface TeamInsight {
  id: string;
  type: "achievement" | "concern" | "opportunity" | "trend";
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  recommendation: string;
  impact: string;
  confidence: number;
}

interface TeamComparison {
  teamId: string;
  teamName: string;
  rank: number;
  score: number;
  metrics: {
    progress: number;
    engagement: number;
    collaboration: number;
    satisfaction: number;
  };
}

const TeamAnalytics = memo(() => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [timeframe, setTimeframe] = useState("30d");
  const [sortBy, setSortBy] = useState("progress");

  // Team data queries
  const { data: teamMembers = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/teams/members", selectedTeam],
    retry: false,
  });

  const { data: teamMetrics } = useQuery<TeamPerformanceMetrics>({
    queryKey: ["/api/teams/performance", selectedTeam, timeframe],
    retry: false,
  });

  const { data: collaborationPatterns = [] } = useQuery<CollaborationPattern[]>({
    queryKey: ["/api/teams/collaboration-patterns", selectedTeam],
    retry: false,
  });

  const { data: teamInsights = [] } = useQuery<TeamInsight[]>({
    queryKey: ["/api/teams/insights", selectedTeam],
    retry: false,
  });

  const { data: teamComparisons = [] } = useQuery<TeamComparison[]>({
    queryKey: ["/api/teams/comparisons", timeframe],
    retry: false,
  });

  // Mock data for comprehensive team analytics
  const mockTeamMembers: TeamMember[] = teamMembers.length > 0 ? teamMembers : [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah@company.com",
      role: "leader",
      joinDate: "2024-01-15",
      lastActive: new Date(Date.now() - 300000).toISOString(),
      progress: 85,
      completedModules: 12,
      totalModules: 16,
      engagementScore: 92,
      collaborationRating: 88,
      riskLevel: "low",
      strengths: ["Leadership", "Communication", "Problem Solving"],
      growthAreas: ["Time Management"]
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael@company.com",
      role: "member",
      joinDate: "2024-01-20",
      lastActive: new Date(Date.now() - 1800000).toISOString(),
      progress: 72,
      completedModules: 10,
      totalModules: 16,
      engagementScore: 78,
      collaborationRating: 85,
      riskLevel: "low",
      strengths: ["Analytical Thinking", "Team Collaboration"],
      growthAreas: ["Public Speaking", "Conflict Resolution"]
    },
    {
      id: "3",
      name: "Lisa Rodriguez",
      email: "lisa@company.com",
      role: "member",
      joinDate: "2024-02-01",
      lastActive: new Date(Date.now() - 86400000).toISOString(),
      progress: 45,
      completedModules: 6,
      totalModules: 16,
      engagementScore: 58,
      collaborationRating: 65,
      riskLevel: "medium",
      strengths: ["Creative Thinking"],
      growthAreas: ["Self-Discipline", "Goal Setting", "Engagement"]
    },
    {
      id: "4",
      name: "David Kim",
      email: "david@company.com",
      role: "member",
      joinDate: "2024-01-10",
      lastActive: new Date(Date.now() - 259200000).toISOString(),
      progress: 28,
      completedModules: 4,
      totalModules: 16,
      engagementScore: 35,
      collaborationRating: 42,
      riskLevel: "high",
      strengths: ["Technical Skills"],
      growthAreas: ["Engagement", "Communication", "Time Management", "Motivation"]
    }
  ];

  const mockTeamMetrics: TeamPerformanceMetrics = teamMetrics || {
    teamId: "team-1",
    teamName: "Leadership Excellence Team",
    memberCount: 4,
    averageProgress: 57.5,
    totalCollaborations: 28,
    averageEngagement: 65.8,
    completionRate: 75,
    retentionRate: 88,
    satisfactionScore: 82,
    productivityIndex: 78,
    knowledgeSharing: 85,
    peerSupport: 79
  };

  const mockCollaborationPatterns: CollaborationPattern[] = collaborationPatterns.length > 0 ? collaborationPatterns : [
    {
      id: "1",
      type: "discussion",
      participants: ["Sarah Johnson", "Michael Chen", "Lisa Rodriguez"],
      frequency: 12,
      effectiveness: 85,
      duration: 45,
      outcomes: ["Improved understanding", "Action plans created", "Follow-up scheduled"]
    },
    {
      id: "2",
      type: "peer_review",
      participants: ["Sarah Johnson", "David Kim"],
      frequency: 6,
      effectiveness: 72,
      duration: 30,
      outcomes: ["Feedback provided", "Areas for improvement identified"]
    },
    {
      id: "3",
      type: "study_group",
      participants: ["Michael Chen", "Lisa Rodriguez"],
      frequency: 8,
      effectiveness: 78,
      duration: 60,
      outcomes: ["Concepts clarified", "Study strategies shared"]
    }
  ];

  const mockTeamInsights: TeamInsight[] = teamInsights.length > 0 ? teamInsights : [
    {
      id: "1",
      type: "concern",
      priority: "high",
      title: "Member Disengagement Risk",
      description: "David Kim shows declining engagement with 3 days since last activity",
      recommendation: "Schedule immediate 1-on-1 intervention and provide additional support",
      impact: "Risk of team member dropout and reduced overall team performance",
      confidence: 87
    },
    {
      id: "2",
      type: "achievement",
      priority: "medium",
      title: "Strong Collaboration Dynamic",
      description: "Team shows exceptional peer support with 85% knowledge sharing rate",
      recommendation: "Leverage this strength as a model for other teams",
      impact: "Enhanced learning outcomes and team cohesion",
      confidence: 94
    },
    {
      id: "3",
      type: "opportunity",
      priority: "medium",
      title: "Leadership Development Potential",
      description: "Sarah Johnson demonstrates strong leadership capabilities with consistent peer mentoring",
      recommendation: "Consider advanced leadership track or mentor role expansion",
      impact: "Enhanced team leadership and knowledge transfer",
      confidence: 89
    }
  ];

  const mockTeamComparisons: TeamComparison[] = teamComparisons.length > 0 ? teamComparisons : [
    {
      teamId: "team-1",
      teamName: "Leadership Excellence Team",
      rank: 3,
      score: 78.5,
      metrics: { progress: 57.5, engagement: 65.8, collaboration: 85, satisfaction: 82 }
    },
    {
      teamId: "team-2",
      teamName: "Innovation Leaders",
      rank: 1,
      score: 89.2,
      metrics: { progress: 84, engagement: 88, collaboration: 92, satisfaction: 93 }
    },
    {
      teamId: "team-3",
      teamName: "Strategic Thinkers",
      rank: 2,
      score: 85.7,
      metrics: { progress: 78, engagement: 82, collaboration: 88, satisfaction: 89 }
    },
    {
      teamId: "team-4",
      teamName: "Future Leaders",
      rank: 4,
      score: 72.3,
      metrics: { progress: 65, engagement: 70, collaboration: 75, satisfaction: 79 }
    }
  ];

  // Team performance trend data
  const teamProgressData = [
    { name: "Week 1", progress: 45, engagement: 62, collaboration: 78, value: 45 },
    { name: "Week 2", progress: 48, engagement: 65, collaboration: 80, value: 48 },
    { name: "Week 3", progress: 52, engagement: 63, collaboration: 82, value: 52 },
    { name: "Week 4", progress: 57.5, engagement: 65.8, collaboration: 85, value: 57.5 },
  ];

  const memberComparisonData = mockTeamMembers.map(member => ({
    name: member.name.split(' ')[0],
    progress: member.progress,
    engagement: member.engagementScore,
    collaboration: member.collaborationRating,
    value: member.progress
  }));

  const collaborationEffectivenessData = mockCollaborationPatterns.map(pattern => ({
    name: pattern.type.replace('_', ' '),
    effectiveness: pattern.effectiveness,
    frequency: pattern.frequency,
    value: pattern.effectiveness
  }));

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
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

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "achievement":
        return <Trophy className="h-5 w-5 text-green-400" />;
      case "concern":
        return <AlertTriangle className="h-5 w-5 text-red-400" />;
      case "opportunity":
        return <Zap className="h-5 w-5 text-blue-400" />;
      case "trend":
        return <TrendingUp className="h-5 w-5 text-purple-400" />;
      default:
        return <BarChart3 className="h-5 w-5 text-gray-400" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins === 1) return "1 min ago";
    if (diffMins < 60) return `${diffMins} mins ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-400"></div>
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
              <Link href="/admin-analytics">
                <button className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Admin Analytics
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Users className="h-8 w-8 text-blue-400" />
                  Team Performance Analytics
                </h1>
                <p className="text-gray-400">Comprehensive team insights and collaboration intelligence</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                <SelectTrigger className="w-64 bg-gray-800 border-gray-700">
                  <Users className="h-4 w-4 mr-2 text-blue-400" />
                  <SelectValue placeholder="Select Team" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  <SelectItem value="team-1">Leadership Excellence Team</SelectItem>
                  <SelectItem value="team-2">Innovation Leaders</SelectItem>
                  <SelectItem value="team-3">Strategic Thinkers</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-32 bg-gray-800 border-gray-700">
                  <Calendar className="h-4 w-4 mr-2 text-green-400" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">7 days</SelectItem>
                  <SelectItem value="30d">30 days</SelectItem>
                  <SelectItem value="90d">90 days</SelectItem>
                </SelectContent>
              </Select>

              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Team Performance Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="text-center p-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30 rounded-lg">
              <Users className="h-6 w-6 mx-auto mb-2 text-blue-400" />
              <p className="text-2xl font-bold text-blue-400">{mockTeamMetrics.memberCount}</p>
              <p className="text-xs text-blue-300">Team Members</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-green-400" />
              <p className="text-2xl font-bold text-green-400">{mockTeamMetrics.averageProgress}%</p>
              <p className="text-xs text-green-300">Avg Progress</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30 rounded-lg">
              <Activity className="h-6 w-6 mx-auto mb-2 text-purple-400" />
              <p className="text-2xl font-bold text-purple-400">{mockTeamMetrics.averageEngagement}%</p>
              <p className="text-xs text-purple-300">Engagement</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/30 rounded-lg">
              <MessageSquare className="h-6 w-6 mx-auto mb-2 text-orange-400" />
              <p className="text-2xl font-bold text-orange-400">{mockTeamMetrics.totalCollaborations}</p>
              <p className="text-xs text-orange-300">Collaborations</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30 rounded-lg">
              <Star className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
              <p className="text-2xl font-bold text-yellow-400">{mockTeamMetrics.satisfactionScore}%</p>
              <p className="text-xs text-yellow-300">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gray-800">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="members" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Team Members
              </TabsTrigger>
              <TabsTrigger value="collaboration" className="flex items-center gap-2">
                <Network className="h-4 w-4" />
                Collaboration
              </TabsTrigger>
              <TabsTrigger value="insights" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Team Insights
              </TabsTrigger>
              <TabsTrigger value="benchmarks" className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                Benchmarks
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Team Progress Trends */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-blue-400 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Team Progress Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={teamProgressData}
                      title=""
                      height={300}
                    />
                  </CardContent>
                </Card>

                {/* Member Performance Comparison */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Member Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="bar"
                      data={memberComparisonData}
                      title=""
                      height={300}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Key Performance Indicators */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-200">Completion Rate</h3>
                      <Award className="h-5 w-5 text-purple-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-purple-400">{mockTeamMetrics.completionRate}%</span>
                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                          Target: 80%
                        </Badge>
                      </div>
                      <Progress value={mockTeamMetrics.completionRate} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-200">Retention Rate</h3>
                      <UserCheck className="h-5 w-5 text-green-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-green-400">{mockTeamMetrics.retentionRate}%</span>
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                          Excellent
                        </Badge>
                      </div>
                      <Progress value={mockTeamMetrics.retentionRate} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-200">Productivity Index</h3>
                      <Zap className="h-5 w-5 text-orange-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-orange-400">{mockTeamMetrics.productivityIndex}</span>
                        <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">
                          +12%
                        </Badge>
                      </div>
                      <Progress value={mockTeamMetrics.productivityIndex} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-200">Knowledge Sharing</h3>
                      <GitBranch className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-blue-400">{mockTeamMetrics.knowledgeSharing}%</span>
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          High
                        </Badge>
                      </div>
                      <Progress value={mockTeamMetrics.knowledgeSharing} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Team Collaboration Overview */}
              <TeamCollaborationChart 
                teamData={{
                  teamId: mockTeamMetrics.teamId,
                  teamName: mockTeamMetrics.teamName,
                  memberCount: mockTeamMetrics.memberCount,
                  averageProgress: mockTeamMetrics.averageProgress,
                  totalDiscussions: 18,
                  totalPolls: 6,
                  collaborationScore: mockTeamMetrics.knowledgeSharing,
                  activityTrend: teamProgressData,
                  memberEngagement: memberComparisonData,
                  lastActivity: new Date().toISOString()
                }}
              />
            </TabsContent>

            <TabsContent value="members" className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-200">Team Member Analysis</h3>
                <div className="flex items-center gap-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                      <Filter className="h-4 w-4 mr-2 text-gray-400" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="progress">Sort by Progress</SelectItem>
                      <SelectItem value="engagement">Sort by Engagement</SelectItem>
                      <SelectItem value="collaboration">Sort by Collaboration</SelectItem>
                      <SelectItem value="risk">Sort by Risk Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4">
                {mockTeamMembers
                  .sort((a, b) => {
                    switch (sortBy) {
                      case "progress":
                        return b.progress - a.progress;
                      case "engagement":
                        return b.engagementScore - a.engagementScore;
                      case "collaboration":
                        return b.collaborationRating - a.collaborationRating;
                      case "risk":
                        const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 };
                        return riskOrder[b.riskLevel] - riskOrder[a.riskLevel];
                      default:
                        return 0;
                    }
                  })
                  .map((member) => (
                  <Card key={member.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-200 flex items-center gap-2">
                              {member.name}
                              {member.role === "leader" && (
                                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                                  Team Leader
                                </Badge>
                              )}
                            </h4>
                            <p className="text-gray-400 text-sm">{member.email}</p>
                            <p className="text-gray-500 text-xs">Last active: {formatTimeAgo(member.lastActive)}</p>
                          </div>
                        </div>
                        <Badge className={getRiskColor(member.riskLevel)}>
                          {member.riskLevel} risk
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <p className="text-lg font-bold text-green-400">{member.progress}%</p>
                          <p className="text-xs text-gray-400">Progress</p>
                          <Progress value={member.progress} className="h-1 mt-1" />
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-blue-400">{member.engagementScore}</p>
                          <p className="text-xs text-gray-400">Engagement</p>
                          <Progress value={member.engagementScore} className="h-1 mt-1" />
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-purple-400">{member.collaborationRating}</p>
                          <p className="text-xs text-gray-400">Collaboration</p>
                          <Progress value={member.collaborationRating} className="h-1 mt-1" />
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-orange-400">
                            {member.completedModules}/{member.totalModules}
                          </p>
                          <p className="text-xs text-gray-400">Modules</p>
                          <Progress value={(member.completedModules / member.totalModules) * 100} className="h-1 mt-1" />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium text-green-400 mb-2 flex items-center gap-2">
                            <Star className="h-4 w-4" />
                            Strengths
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {member.strengths.map((strength) => (
                              <Badge key={strength} className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                                {strength}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-yellow-400 mb-2 flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            Growth Areas
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {member.growthAreas.map((area) => (
                              <Badge key={area} className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-xs">
                                {area}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="collaboration" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Collaboration Effectiveness */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-purple-400 flex items-center gap-2">
                      <Network className="h-5 w-5" />
                      Collaboration Effectiveness
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="bar"
                      data={collaborationEffectivenessData}
                      title=""
                      height={300}
                    />
                  </CardContent>
                </Card>

                {/* Collaboration Patterns */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 flex items-center gap-2">
                      <Layers className="h-5 w-5" />
                      Collaboration Patterns
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockCollaborationPatterns.map((pattern) => (
                      <div key={pattern.id} className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-200 capitalize">
                            {pattern.type.replace('_', ' ')}
                          </h4>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                              {pattern.frequency} sessions
                            </Badge>
                            <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                              {pattern.effectiveness}% effective
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-400 text-sm">
                              {pattern.participants.join(', ')}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-400 text-sm">{pattern.duration} min avg</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid gap-4">
                {mockTeamInsights.map((insight) => (
                  <Card key={insight.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-gray-700/50 rounded-lg">
                          {getInsightIcon(insight.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-200">{insight.title}</h4>
                            <div className="flex items-center gap-2">
                              <Badge className={getRiskColor(insight.priority)}>
                                {insight.priority}
                              </Badge>
                              <Badge className="bg-gray-600/20 text-gray-300 border-gray-600/30">
                                {insight.confidence}% confidence
                              </Badge>
                            </div>
                          </div>
                          <p className="text-gray-400 mb-3">{insight.description}</p>
                          <div className="bg-gray-700/30 rounded-lg p-3 mb-3">
                            <h5 className="font-medium text-blue-400 mb-1">Recommendation</h5>
                            <p className="text-gray-300 text-sm">{insight.recommendation}</p>
                          </div>
                          <div className="bg-gray-700/30 rounded-lg p-3">
                            <h5 className="font-medium text-green-400 mb-1">Expected Impact</h5>
                            <p className="text-gray-300 text-sm">{insight.impact}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="benchmarks" className="space-y-6">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-yellow-400 flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Team Performance Benchmarks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTeamComparisons.map((team, index) => (
                      <div key={team.teamId} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full">
                            <span className="text-white font-bold text-sm">#{team.rank}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-200">{team.teamName}</h4>
                            <p className="text-gray-400 text-sm">Overall Score: {team.score}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 text-center">
                          <div>
                            <p className="text-sm font-medium text-green-400">{team.metrics.progress}%</p>
                            <p className="text-xs text-gray-400">Progress</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-blue-400">{team.metrics.engagement}%</p>
                            <p className="text-xs text-gray-400">Engagement</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-purple-400">{team.metrics.collaboration}%</p>
                            <p className="text-xs text-gray-400">Collaboration</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-orange-400">{team.metrics.satisfaction}%</p>
                            <p className="text-xs text-gray-400">Satisfaction</p>
                          </div>
                        </div>
                      </div>
                    ))}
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

TeamAnalytics.displayName = "TeamAnalytics";
export default TeamAnalytics;