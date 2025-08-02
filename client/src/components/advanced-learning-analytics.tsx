import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Brain, 
  TrendingUp, 
  Clock, 
  Target, 
  Users, 
  BookOpen,
  Lightbulb,
  Activity
} from "lucide-react";

interface AdvancedLearningAnalyticsProps {
  userId: string;
  teamId?: string;
}

interface LearningMetrics {
  cognitiveLoad: number;
  retentionRate: number;
  engagementScore: number;
  collaborationIndex: number;
  stressLevel: 'low' | 'medium' | 'high';
  optimalLearningTime: string;
  personalizedRecommendations: string[];
}

interface LearningPattern {
  day: string;
  focus: number;
  retention: number;
  engagement: number;
}

const COLORS = ['#fb923c', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'];

export default function AdvancedLearningAnalytics({ userId, teamId }: AdvancedLearningAnalyticsProps) {
  const [metrics, setMetrics] = useState<LearningMetrics>({
    cognitiveLoad: 65,
    retentionRate: 78,
    engagementScore: 82,
    collaborationIndex: 74,
    stressLevel: 'medium',
    optimalLearningTime: '10:00 AM - 12:00 PM',
    personalizedRecommendations: [
      'Take more micro-breaks during complex modules',
      'Practice breathing exercises before challenging content',
      'Engage more in team discussions to boost collaboration',
      'Review material within 24 hours for better retention'
    ]
  });

  const [learningPatterns, setLearningPatterns] = useState<LearningPattern[]>([
    { day: 'Mon', focus: 85, retention: 75, engagement: 90 },
    { day: 'Tue', focus: 78, retention: 82, engagement: 85 },
    { day: 'Wed', focus: 92, retention: 88, engagement: 78 },
    { day: 'Thu', focus: 88, retention: 76, engagement: 82 },
    { day: 'Fri', focus: 72, retention: 68, engagement: 75 },
    { day: 'Sat', focus: 65, retention: 72, engagement: 80 },
    { day: 'Sun', focus: 70, retention: 78, engagement: 85 }
  ]);

  const competencyData = [
    { name: 'Self-Awareness', value: 85, color: '#fb923c' },
    { name: 'Empathy', value: 78, color: '#34d399' },
    { name: 'Communication', value: 82, color: '#60a5fa' },
    { name: 'Conflict Resolution', value: 65, color: '#a78bfa' },
    { name: 'Decision Making', value: 88, color: '#f472b6' }
  ];

  const getStressLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStressLevelBg = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-400/20';
      case 'medium': return 'bg-yellow-400/20';
      case 'high': return 'bg-red-400/20';
      default: return 'bg-gray-400/20';
    }
  };

  return (
    <div className="space-y-6" role="region" aria-labelledby="analytics-heading">
      <div className="mb-6">
        <h2 id="analytics-heading" className="font-serif text-3xl font-bold gradient-text mb-2">
          Advanced Learning Analytics
        </h2>
        <p className="text-gray-300">
          AI-powered insights to optimize your learning journey and maximize retention.
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="content-card border-orange-400/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Brain className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-gray-400">Cognitive Load</p>
                <p className="text-2xl font-bold text-white">{metrics.cognitiveLoad}%</p>
              </div>
            </div>
            <Progress value={metrics.cognitiveLoad} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="content-card border-green-400/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Retention Rate</p>
                <p className="text-2xl font-bold text-white">{metrics.retentionRate}%</p>
              </div>
            </div>
            <Progress value={metrics.retentionRate} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="content-card border-blue-400/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Activity className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Engagement</p>
                <p className="text-2xl font-bold text-white">{metrics.engagementScore}%</p>
              </div>
            </div>
            <Progress value={metrics.engagementScore} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="content-card border-purple-400/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-gray-400">Collaboration</p>
                <p className="text-2xl font-bold text-white">{metrics.collaborationIndex}%</p>
              </div>
            </div>
            <Progress value={metrics.collaborationIndex} className="mt-3" />
          </CardContent>
        </Card>
      </div>

      {/* Learning Patterns Chart */}
      <Card className="content-card border-orange-400/20">
        <CardHeader>
          <CardTitle className="font-serif text-xl gradient-text flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Weekly Learning Patterns
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={learningPatterns}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="focus" stroke="#fb923c" strokeWidth={2} />
                <Line type="monotone" dataKey="retention" stroke="#34d399" strokeWidth={2} />
                <Line type="monotone" dataKey="engagement" stroke="#60a5fa" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Competency Breakdown */}
        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="font-serif text-xl gradient-text flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Leadership Competencies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competencyData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">{item.name}</span>
                    <span className="text-white font-semibold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500" 
                      style={{ 
                        width: `${item.value}%`,
                        backgroundColor: item.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stress & Wellness Monitoring */}
        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="font-serif text-xl gradient-text flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Wellness & Optimization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`p-4 rounded-lg ${getStressLevelBg(metrics.stressLevel)}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Current Stress Level</span>
                <span className={`font-semibold capitalize ${getStressLevelColor(metrics.stressLevel)}`}>
                  {metrics.stressLevel}
                </span>
              </div>
              <p className="text-sm text-gray-400">
                {metrics.stressLevel === 'high' && 'Consider taking a sensory regulation break before continuing.'}
                {metrics.stressLevel === 'medium' && 'Good balance - continue with occasional breaks.'}
                {metrics.stressLevel === 'low' && 'Excellent! You\'re in an optimal learning state.'}
              </p>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-lg">
              <h4 className="font-semibold text-orange-400 mb-2">Optimal Learning Time</h4>
              <p className="text-white">{metrics.optimalLearningTime}</p>
              <p className="text-sm text-gray-400 mt-1">
                Based on your historical performance patterns
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI-Powered Recommendations */}
      <Card className="content-card border-orange-400/20">
        <CardHeader>
          <CardTitle className="font-serif text-xl gradient-text flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Personalized Learning Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {metrics.personalizedRecommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
                <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                  {index + 1}
                </div>
                <p className="text-gray-300 flex-1">{recommendation}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <Button className="themed-btn">
              Generate New Insights
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}