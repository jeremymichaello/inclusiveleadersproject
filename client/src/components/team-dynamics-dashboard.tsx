import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  MessageCircle, 
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Target,
  Shield
} from "lucide-react";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, RadialBarChart, RadialBar, PieChart, Pie, Cell } from "recharts";

interface TeamDynamicsDashboardProps {
  teamId: string;
}

export function TeamDynamicsDashboard({ teamId }: TeamDynamicsDashboardProps) {
  const [timeframe, setTimeframe] = useState("week");
  const [selectedMetric, setSelectedMetric] = useState("engagement");

  const { data: teamAnalysis, isLoading: analysisLoading } = useQuery({
    queryKey: ['/api/team-dynamics', teamId],
    queryFn: async () => {
      const response = await fetch(`/api/team-dynamics/${teamId}`);
      if (!response.ok) throw new Error('Failed to fetch team analysis');
      return response.json();
    },
  });

  const { data: communicationPatterns, isLoading: patternsLoading } = useQuery({
    queryKey: ['/api/team-dynamics', teamId, 'communication-patterns'],
    queryFn: async () => {
      const response = await fetch(`/api/team-dynamics/${teamId}/communication-patterns`);
      if (!response.ok) throw new Error('Failed to fetch communication patterns');
      return response.json();
    },
  });

  const { data: frictionData, isLoading: frictionLoading } = useQuery({
    queryKey: ['/api/team-dynamics', teamId, 'friction-detection'],
    queryFn: async () => {
      const response = await fetch(`/api/team-dynamics/${teamId}/friction-detection`);
      if (!response.ok) throw new Error('Failed to fetch friction data');
      return response.json();
    },
  });

  const { data: recommendations, isLoading: recommendationsLoading } = useQuery({
    queryKey: ['/api/team-dynamics', teamId, 'recommendations'],
    queryFn: async () => {
      const response = await fetch(`/api/team-dynamics/${teamId}/recommendations`);
      if (!response.ok) throw new Error('Failed to fetch recommendations');
      return response.json();
    },
  });

  const { data: teamInteractions } = useQuery({
    queryKey: ['/api/team-interactions', teamId, timeframe],
    queryFn: async () => {
      const response = await fetch(`/api/team-interactions/${teamId}?timeframe=${timeframe}`);
      if (!response.ok) throw new Error('Failed to fetch team interactions');
      return response.json();
    },
  });

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'high': return AlertTriangle;
      case 'medium': return Clock;
      case 'low': return CheckCircle;
      default: return Activity;
    }
  };

  // Mock data for charts (in real implementation, this would come from the API)
  const engagementData = [
    { name: 'Mon', engagement: 85, communication: 92, collaboration: 78 },
    { name: 'Tue', engagement: 88, communication: 89, collaboration: 82 },
    { name: 'Wed', engagement: 82, communication: 85, collaboration: 86 },
    { name: 'Thu', engagement: 90, communication: 94, collaboration: 88 },
    { name: 'Fri', engagement: 87, communication: 91, collaboration: 85 },
  ];

  const sentimentData = [
    { name: 'Positive', value: 65, color: '#10B981' },
    { name: 'Neutral', value: 25, color: '#6B7280' },
    { name: 'Negative', value: 10, color: '#EF4444' },
  ];

  if (analysisLoading || patternsLoading || frictionLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Analyzing team dynamics...</p>
        </div>
      </div>
    );
  }

  const RiskIcon = frictionData ? getRiskIcon(frictionData.level) : Activity;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8" />
            Team Dynamics Dashboard
          </h1>
          <p className="text-muted-foreground">
            Predictive insights and communication pattern analysis
          </p>
        </div>
        <Select value={timeframe} onValueChange={setTimeframe}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Risk Level Alert */}
      {frictionData && (
        <Alert className={getRiskLevelColor(frictionData.level)}>
          <RiskIcon className="h-4 w-4" />
          <AlertDescription>
            <div className="flex items-center justify-between">
              <div>
                <strong>Team Friction Level: {frictionData.level.toUpperCase()}</strong>
                {frictionData.indicators?.length > 0 && (
                  <div className="mt-1 text-sm">
                    {frictionData.indicators.join(', ')}
                  </div>
                )}
              </div>
              <Badge variant={frictionData.level === 'high' ? 'destructive' : frictionData.level === 'medium' ? 'secondary' : 'default'}>
                Score: {frictionData.score || 0}
              </Badge>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Interactions</p>
                <p className="text-2xl font-bold">{communicationPatterns?.totalInteractions || 0}</p>
              </div>
              <MessageCircle className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">+12%</span>
              <span className="text-muted-foreground ml-1">vs last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold">{Math.round(communicationPatterns?.averageResponseTime || 0)}m</p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingDown className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">-5m</span>
              <span className="text-muted-foreground ml-1">faster</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Engagement Level</p>
                <p className="text-2xl font-bold">{Math.round(communicationPatterns?.averageEngagement || 0)}/10</p>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div className="mt-2">
              <Progress value={(communicationPatterns?.averageEngagement || 0) * 10} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Collaboration Score</p>
                <p className="text-2xl font-bold">8.5/10</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600">Excellent</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="patterns" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="patterns">Communication Patterns</TabsTrigger>
          <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
          <TabsTrigger value="predictions">Predictive Insights</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="patterns" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Engagement Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLineChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="engagement" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="communication" stroke="#82ca9d" strokeWidth={2} />
                    <Line type="monotone" dataKey="collaboration" stroke="#ffc658" strokeWidth={2} />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Interaction Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {communicationPatterns?.interactionTypes && Object.entries(communicationPatterns.interactionTypes).map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between">
                      <span className="capitalize font-medium">{type}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={(count as number) / Math.max(...Object.values(communicationPatterns.interactionTypes)) * 100} className="w-24 h-2" />
                        <span className="text-sm font-medium">{count as number}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sentiment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Sentiment Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-4">
                  {sentimentData.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-sm">{entry.name}: {entry.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Communication Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Response Quality</span>
                      <span>87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Participation Rate</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Constructive Feedback</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Conflict Resolution</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Predictive Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-600">Positive Trend</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Team collaboration is expected to improve by 15% next week based on current patterns.
                  </p>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium text-yellow-600">Watch Area</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Response times may increase if current workload patterns continue.
                  </p>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-600">Opportunity</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Peak engagement window identified: Tuesday-Thursday 2-4 PM.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <div className="space-y-4">
            {recommendations?.map((rec: any, index: number) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'secondary' : 'default'}>
                          {rec.priority} priority
                        </Badge>
                        <Badge variant="outline">{rec.type}</Badge>
                      </div>
                      <h4 className="font-medium mb-2">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                      {rec.actionSteps && (
                        <div>
                          <p className="text-sm font-medium mb-2">Recommended Actions:</p>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {rec.actionSteps.map((step: string, stepIndex: number) => (
                              <li key={stepIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <Button size="sm" className="ml-4">
                      Implement
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}