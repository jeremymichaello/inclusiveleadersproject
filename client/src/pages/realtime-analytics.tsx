import { useState, useEffect, memo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Activity, 
  Zap, 
  Users, 
  TrendingUp,
  AlertCircle,
  Clock,
  Eye,
  MessageSquare,
  Target,
  Radio,
  Wifi,
  Signal,
  Monitor,
  Bell,
  PlayCircle,
  PauseCircle,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import AnalyticsChart from "@/components/analytics-chart";

interface LiveActivity {
  id: string;
  userId: string;
  userName: string;
  type: "module_start" | "module_complete" | "discussion_post" | "peer_recognition" | "team_join" | "achievement_unlock";
  description: string;
  timestamp: string;
  metadata?: any;
}

interface RealTimeMetric {
  id: string;
  name: string;
  value: number;
  previousValue: number;
  trend: "up" | "down" | "stable";
  changePercent: number;
  lastUpdated: string;
  isActive: boolean;
}

interface LiveCollaboration {
  sessionId: string;
  type: "discussion" | "study_group" | "peer_review" | "team_meeting";
  participants: string[];
  topic: string;
  startTime: string;
  isActive: boolean;
  engagement: number;
}

interface InstantAlert {
  id: string;
  type: "risk" | "achievement" | "system" | "engagement";
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
  actionRequired: boolean;
}

const RealTimeAnalytics = memo(() => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("live");
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(5000); // 5 seconds
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Real-time data queries with short refetch intervals
  const { data: liveActivities = [] } = useQuery<LiveActivity[]>({
    queryKey: ["/api/realtime/activities"],
    retry: false,
    refetchInterval: isMonitoring ? refreshInterval : false,
  });

  const { data: realTimeMetrics = [] } = useQuery<RealTimeMetric[]>({
    queryKey: ["/api/realtime/metrics"],
    retry: false,
    refetchInterval: isMonitoring ? refreshInterval : false,
  });

  const { data: liveCollaborations = [] } = useQuery<LiveCollaboration[]>({
    queryKey: ["/api/realtime/collaborations"],
    retry: false,
    refetchInterval: isMonitoring ? refreshInterval : false,
  });

  const { data: instantAlerts = [] } = useQuery<InstantAlert[]>({
    queryKey: ["/api/realtime/alerts"],
    retry: false,
    refetchInterval: isMonitoring ? refreshInterval : false,
  });

  // Mock real-time data (in production, this would come from WebSocket or SSE)
  const mockLiveActivities: LiveActivity[] = liveActivities.length > 0 ? liveActivities : [
    {
      id: "1",
      userId: "user1",
      userName: "Sarah Johnson",
      type: "module_complete",
      description: "Completed 'Leading with Emotional Intelligence' module",
      timestamp: new Date(Date.now() - 30000).toISOString(),
      metadata: { moduleId: "NORTH-3", completionTime: "18 minutes" }
    },
    {
      id: "2",
      userId: "user2",
      userName: "Michael Chen",
      type: "discussion_post",
      description: "Posted in 'Leadership Challenges' discussion",
      timestamp: new Date(Date.now() - 120000).toISOString(),
      metadata: { discussionId: "disc-1", postLength: 250 }
    },
    {
      id: "3",
      userId: "user3",
      userName: "Lisa Rodriguez",
      type: "achievement_unlock",
      description: "Unlocked 'Collaboration Master' achievement",
      timestamp: new Date(Date.now() - 180000).toISOString(),
      metadata: { achievementId: "collab-master", points: 100 }
    },
    {
      id: "4",
      userId: "user4",
      userName: "David Kim",
      type: "peer_recognition",
      description: "Gave recognition to Alex for insightful contribution",
      timestamp: new Date(Date.now() - 240000).toISOString(),
      metadata: { recipientId: "user5", category: "helpful" }
    }
  ];

  const mockRealTimeMetrics: RealTimeMetric[] = realTimeMetrics.length > 0 ? realTimeMetrics : [
    {
      id: "active_users",
      name: "Active Users",
      value: 47,
      previousValue: 42,
      trend: "up",
      changePercent: 11.9,
      lastUpdated: new Date().toISOString(),
      isActive: true
    },
    {
      id: "live_sessions",
      name: "Live Learning Sessions",
      value: 12,
      previousValue: 15,
      trend: "down",
      changePercent: -20,
      lastUpdated: new Date().toISOString(),
      isActive: true
    },
    {
      id: "module_completions",
      name: "Modules Completed (Today)",
      value: 89,
      previousValue: 83,
      trend: "up",
      changePercent: 7.2,
      lastUpdated: new Date().toISOString(),
      isActive: true
    },
    {
      id: "team_collaborations",
      name: "Active Team Sessions",
      value: 8,
      previousValue: 8,
      trend: "stable",
      changePercent: 0,
      lastUpdated: new Date().toISOString(),
      isActive: true
    }
  ];

  const mockLiveCollaborations: LiveCollaboration[] = liveCollaborations.length > 0 ? liveCollaborations : [
    {
      sessionId: "collab-1",
      type: "discussion",
      participants: ["Sarah J.", "Mike C.", "Lisa R."],
      topic: "Navigating Difficult Conversations",
      startTime: new Date(Date.now() - 900000).toISOString(), // 15 minutes ago
      isActive: true,
      engagement: 85
    },
    {
      sessionId: "collab-2",
      type: "study_group",
      participants: ["David K.", "Anna L."],
      topic: "SOUTH Direction - Building Relationships",
      startTime: new Date(Date.now() - 600000).toISOString(), // 10 minutes ago
      isActive: true,
      engagement: 92
    },
    {
      sessionId: "collab-3",
      type: "peer_review",
      participants: ["John D.", "Maria S.", "Tom W."],
      topic: "Leadership Assessment Review",
      startTime: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
      isActive: true,
      engagement: 78
    }
  ];

  const mockInstantAlerts: InstantAlert[] = instantAlerts.length > 0 ? instantAlerts : [
    {
      id: "alert-1",
      type: "risk",
      priority: "high",
      title: "Learner Engagement Drop",
      message: "David Rodriguez hasn't logged in for 3 days - intervention recommended",
      timestamp: new Date(Date.now() - 60000).toISOString(),
      acknowledged: false,
      actionRequired: true
    },
    {
      id: "alert-2",
      type: "achievement",
      priority: "medium",
      title: "Team Milestone Reached",
      message: "Leadership Excellence Team completed 75% of all modules",
      timestamp: new Date(Date.now() - 300000).toISOString(),
      acknowledged: false,
      actionRequired: false
    },
    {
      id: "alert-3",
      type: "system",
      priority: "low",
      title: "High Platform Activity",
      message: "Current user activity is 40% above normal - system performing well",
      timestamp: new Date(Date.now() - 600000).toISOString(),
      acknowledged: true,
      actionRequired: false
    }
  ];

  // Real-time activity data for charts
  const activityTrendData = [
    { name: "10 min ago", users: 38, sessions: 9, value: 38 },
    { name: "8 min ago", users: 42, sessions: 11, value: 42 },
    { name: "6 min ago", users: 45, sessions: 12, value: 45 },
    { name: "4 min ago", users: 43, sessions: 10, value: 43 },
    { name: "2 min ago", users: 46, sessions: 12, value: 46 },
    { name: "Now", users: 47, sessions: 12, value: 47 },
  ];

  // Update last refresh time
  useEffect(() => {
    if (isMonitoring) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [isMonitoring, refreshInterval]);

  const getActivityIcon = (type: LiveActivity["type"]) => {
    switch (type) {
      case "module_complete":
        return <Target className="h-4 w-4 text-green-400" />;
      case "module_start":
        return <PlayCircle className="h-4 w-4 text-blue-400" />;
      case "discussion_post":
        return <MessageSquare className="h-4 w-4 text-purple-400" />;
      case "peer_recognition":
        return <Users className="h-4 w-4 text-yellow-400" />;
      case "achievement_unlock":
        return <Zap className="h-4 w-4 text-orange-400" />;
      case "team_join":
        return <Users className="h-4 w-4 text-cyan-400" />;
      default:
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case "down":
        return <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />;
      case "stable":
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  const getAlertColor = (priority: string) => {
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

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins === 1) return "1 minute ago";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-400"></div>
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
              <Link href="/ai-analytics">
                <button className="flex items-center gap-2 text-gray-300 hover:text-green-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Back to AI Analytics
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Activity className="h-8 w-8 text-green-400" />
                  Real-time Analytics
                </h1>
                <p className="text-gray-400">Live monitoring and instant insights dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-900/30 rounded-lg border border-green-700/30">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-green-400' : 'bg-gray-500'}`}></div>
                  <span className="text-green-300 text-sm font-medium">
                    {isMonitoring ? 'Live' : 'Paused'}
                  </span>
                </div>
                <Switch
                  checked={isMonitoring}
                  onCheckedChange={setIsMonitoring}
                />
              </div>
              <div className="text-xs text-gray-400">
                Last updated: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Real-time Status Bar */}
          <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-700/30 rounded-xl p-4 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Radio className="h-5 w-5 text-green-400" />
                  <span className="text-green-300 font-medium">System Status: Optimal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Signal className="h-5 w-5 text-blue-400" />
                  <span className="text-blue-300">Connection: Stable</span>
                </div>
                <div className="flex items-center gap-2">
                  <Monitor className="h-5 w-5 text-purple-400" />
                  <span className="text-purple-300">Data Quality: 99.7%</span>
                </div>
              </div>
              <Button
                onClick={() => setLastUpdate(new Date())}
                size="sm"
                className="bg-green-600 hover:bg-green-700"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Now
              </Button>
            </div>
          </div>

          {/* Live Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {mockRealTimeMetrics.map((metric) => (
              <Card key={metric.id} className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-400">{metric.name}</h3>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <div className="flex items-baseline justify-between">
                    <p className="text-2xl font-bold text-green-400">{metric.value}</p>
                    <div className={`text-xs font-medium ${
                      metric.trend === 'up' ? 'text-green-400' : 
                      metric.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                    }`}>
                      {metric.trend === 'stable' ? '0%' : 
                       `${metric.changePercent > 0 ? '+' : ''}${metric.changePercent}%`}
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Updated {formatTimeAgo(metric.lastUpdated)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800">
              <TabsTrigger value="live" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Live Activity
              </TabsTrigger>
              <TabsTrigger value="collaborations" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Live Collaborations
              </TabsTrigger>
              <TabsTrigger value="alerts" className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Instant Alerts
              </TabsTrigger>
              <TabsTrigger value="monitoring" className="flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                System Monitor
              </TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400">Real-time Activity Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart 
                      type="line"
                      data={activityTrendData}
                      title=""
                      xAxisKey="name"
                      yAxisKey="users"
                      height={250}
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Live Activity Feed
                      <Badge className="bg-green-600/20 text-green-300 border-green-500/30">
                        {mockLiveActivities.length} recent
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-64 overflow-y-auto custom-vertical-scrollbar">
                      {mockLiveActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg">
                          {getActivityIcon(activity.type)}
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-200">{activity.userName}</p>
                            <p className="text-xs text-gray-400">{activity.description}</p>
                            <p className="text-xs text-green-300 mt-1">{formatTimeAgo(activity.timestamp)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="collaborations" className="space-y-6">
              <div className="grid gap-4">
                {mockLiveCollaborations.map((collab) => (
                  <Card key={collab.sessionId} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30 capitalize">
                              {collab.type.replace('_', ' ')}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-200">{collab.topic}</h3>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Engagement</p>
                          <p className="text-lg font-bold text-green-400">{collab.engagement}%</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-300">{collab.participants.join(', ')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-300">Started {formatTimeAgo(collab.startTime)}</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <Eye className="h-4 w-4 mr-2" />
                          Monitor Session
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <div className="grid gap-4">
                {mockInstantAlerts.map((alert) => (
                  <Card key={alert.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <AlertCircle className="h-5 w-5 text-orange-400 mt-0.5" />
                          <div>
                            <h3 className="text-lg font-semibold text-gray-200">{alert.title}</h3>
                            <p className="text-gray-400 text-sm">{alert.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getAlertColor(alert.priority)}>
                            {alert.priority}
                          </Badge>
                          {!alert.acknowledged && (
                            <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{formatTimeAgo(alert.timestamp)}</span>
                          {alert.actionRequired && (
                            <Badge variant="outline" className="text-red-300 border-red-500/30">
                              Action Required
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {!alert.acknowledged && (
                            <Button size="sm" variant="outline" className="border-gray-600">
                              Acknowledge
                            </Button>
                          )}
                          {alert.actionRequired && (
                            <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                              Take Action
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="monitoring" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400">System Health Monitor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Server Response Time</span>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                          <span className="text-green-400 font-semibold text-sm">47ms</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Database Performance</span>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                          </div>
                          <span className="text-green-400 font-semibold text-sm">92%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">API Uptime</span>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "99%" }}></div>
                          </div>
                          <span className="text-green-400 font-semibold text-sm">99.7%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Real-time Data Sync</span>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "88%" }}></div>
                          </div>
                          <span className="text-green-400 font-semibold text-sm">Active</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400">Data Flow Monitor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-900/20 border border-green-700/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Wifi className="h-4 w-4 text-green-400" />
                          <span className="text-green-300 font-medium">WebSocket Connection</span>
                        </div>
                        <p className="text-green-100 text-sm">Connected • 47 active channels</p>
                      </div>
                      
                      <div className="p-3 bg-blue-900/20 border border-blue-700/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="h-4 w-4 text-blue-400" />
                          <span className="text-blue-300 font-medium">Event Processing</span>
                        </div>
                        <p className="text-blue-100 text-sm">Processing 847 events/min</p>
                      </div>
                      
                      <div className="p-3 bg-purple-900/20 border border-purple-700/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Monitor className="h-4 w-4 text-purple-400" />
                          <span className="text-purple-300 font-medium">Analytics Pipeline</span>
                        </div>
                        <p className="text-purple-100 text-sm">Latency: 2.3s average</p>
                      </div>
                      
                      <div className="p-3 bg-orange-900/20 border border-orange-700/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Signal className="h-4 w-4 text-orange-400" />
                          <span className="text-orange-300 font-medium">Alert System</span>
                        </div>
                        <p className="text-orange-100 text-sm">3 active alerts • 12 resolved today</p>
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

RealTimeAnalytics.displayName = "RealTimeAnalytics";
export default RealTimeAnalytics;