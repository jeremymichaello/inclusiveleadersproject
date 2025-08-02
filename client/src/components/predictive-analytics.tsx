import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Brain, 
  Target, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  Users,
  Lightbulb,
  Zap,
  BarChart3
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

interface PredictiveAnalyticsProps {
  userId: string;
  teamId?: string;
}

interface PredictionData {
  completionPrediction: {
    estimatedDays: number;
    confidence: number;
    factors: string[];
  };
  riskFactors: RiskFactor[];
  recommendations: EnhancedRecommendation[];
  teamDynamics: TeamDynamicInsight[];
  learningOptimization: LearningOptimization;
}

interface RiskFactor {
  type: 'engagement' | 'progress' | 'collaboration' | 'stress';
  level: 'low' | 'medium' | 'high';
  description: string;
  impact: string;
  mitigation: string;
}

interface EnhancedRecommendation {
  id: string;
  type: 'content' | 'timing' | 'method' | 'peer';
  priority: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  expectedImpact: string;
  timeToImplement: string;
  successProbability: number;
}

interface TeamDynamicInsight {
  insight: string;
  supportingData: string;
  recommendedAction: string;
  impactOnLearning: string;
}

interface LearningOptimization {
  optimalStudyTimes: string[];
  preferredContentTypes: string[];
  socialLearningMatches: string[];
  adaptivePathSuggestions: string[];
}

export default function PredictiveAnalytics({ userId, teamId }: PredictiveAnalyticsProps) {
  const [predictions, setPredictions] = useState<PredictionData>({
    completionPrediction: {
      estimatedDays: 42,
      confidence: 87,
      factors: [
        "Current learning velocity: 2.1 modules/week",
        "Engagement level trending upward (+15%)",
        "Strong peer interaction patterns",
        "Optimal learning time alignment"
      ]
    },
    riskFactors: [
      {
        type: 'engagement',
        level: 'low',
        description: 'Slight decrease in discussion participation',
        impact: 'May slow collaborative learning by 10-15%',
        mitigation: 'Increase peer interaction through guided discussions'
      },
      {
        type: 'progress',
        level: 'medium',
        description: 'Module completion time increasing',
        impact: 'Could delay overall program completion by 1-2 weeks',
        mitigation: 'Implement micro-learning sessions and progress checkpoints'
      }
    ],
    recommendations: [
      {
        id: '1',
        type: 'timing',
        priority: 'high',
        title: 'Optimize Learning Schedule',
        description: 'Your peak performance occurs between 9-11 AM and 2-4 PM',
        expectedImpact: '+25% retention, +15% completion speed',
        timeToImplement: '1 week',
        successProbability: 92
      },
      {
        id: '2',
        type: 'peer',
        priority: 'medium',
        title: 'Connect with Sarah Chen',
        description: 'Similar learning style and complementary strengths in communication',
        expectedImpact: '+20% engagement, +10% skill development',
        timeToImplement: '2 days',
        successProbability: 78
      },
      {
        id: '3',
        type: 'content',
        priority: 'high',
        title: 'Scenario-Based Learning Focus',
        description: 'Your performance improves 35% with practical scenarios vs. theoretical content',
        expectedImpact: '+35% skill application, +20% retention',
        timeToImplement: 'Immediate',
        successProbability: 95
      }
    ],
    teamDynamics: [
      {
        insight: 'Team communication patterns show 40% increase in supportive exchanges',
        supportingData: 'Analysis of 127 team interactions over past 2 weeks',
        recommendedAction: 'Leverage this positive momentum for peer mentoring',
        impactOnLearning: 'Strong team cohesion correlates with 25% better individual outcomes'
      },
      {
        insight: 'Knowledge gaps are complementary across team members',
        supportingData: 'Skills assessment shows 85% coverage when combined',
        recommendedAction: 'Implement peer teaching rotations',
        impactOnLearning: 'Peer teaching improves retention by 40% for both teacher and learner'
      }
    ],
    learningOptimization: {
      optimalStudyTimes: ['9:00-11:00 AM', '2:00-4:00 PM', '7:00-8:30 PM'],
      preferredContentTypes: ['Interactive scenarios', 'Video content', 'Peer discussions'],
      socialLearningMatches: ['Sarah Chen (Communication)', 'Marcus Rodriguez (Conflict Resolution)', 'Dr. Kim Park (Strategic Thinking)'],
      adaptivePathSuggestions: [
        'Fast-track through NORTH modules (strong foundation)',
        'Extended practice in EAST modules (growth area)',
        'Peer collaboration emphasis in SOUTH modules',
        'Individual reflection focus in WEST modules'
      ]
    }
  });

  const [learningVelocityData] = useState([
    { week: 'Week 1', predicted: 1.5, actual: 1.8, optimized: 2.2 },
    { week: 'Week 2', predicted: 1.8, actual: 2.1, optimized: 2.5 },
    { week: 'Week 3', predicted: 2.0, actual: 1.9, optimized: 2.3 },
    { week: 'Week 4', predicted: 2.2, actual: 2.3, optimized: 2.7 },
    { week: 'Week 5', predicted: 2.1, actual: null, optimized: 2.8 },
    { week: 'Week 6', predicted: 2.3, actual: null, optimized: 3.0 }
  ]);

  const [competencyRadarData] = useState([
    { competency: 'Self-Awareness', current: 75, predicted: 88, peer_avg: 70 },
    { competency: 'Communication', current: 82, predicted: 92, peer_avg: 78 },
    { competency: 'Empathy', current: 68, predicted: 85, peer_avg: 72 },
    { competency: 'Conflict Resolution', current: 60, predicted: 78, peer_avg: 65 },
    { competency: 'Decision Making', current: 85, predicted: 90, peer_avg: 75 },
    { competency: 'Cultural Awareness', current: 70, predicted: 88, peer_avg: 68 }
  ]);

  const getRiskColor = (level: RiskFactor['level']) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/20';
      case 'high': return 'text-red-400 bg-red-400/20';
    }
  };

  const getRiskIcon = (type: RiskFactor['type']) => {
    switch (type) {
      case 'engagement': return Users;
      case 'progress': return TrendingUp;
      case 'collaboration': return Users;
      case 'stress': return AlertTriangle;
    }
  };

  const getPriorityColor = (priority: EnhancedRecommendation['priority']) => {
    switch (priority) {
      case 'low': return 'border-gray-500 text-gray-400';
      case 'medium': return 'border-yellow-400 text-yellow-400';
      case 'high': return 'border-red-400 text-red-400';
    }
  };

  return (
    <div className="space-y-6" role="region" aria-labelledby="predictive-analytics-heading">
      <div className="mb-6">
        <h2 id="predictive-analytics-heading" className="font-serif text-3xl font-bold gradient-text mb-2">
          AI-Powered Predictive Learning Analytics
        </h2>
        <p className="text-gray-300">
          Advanced machine learning insights to optimize your learning journey and predict outcomes.
        </p>
      </div>

      {/* Completion Prediction Card */}
      <Card className="content-card border-green-400/20">
        <CardHeader>
          <CardTitle className="text-green-400 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Completion Prediction
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">
                  {predictions.completionPrediction.estimatedDays} days
                </div>
                <p className="text-gray-300">Estimated completion time</p>
                <div className="mt-2">
                  <span className="text-sm text-green-400">
                    {predictions.completionPrediction.confidence}% confidence
                  </span>
                </div>
              </div>
              <Progress 
                value={predictions.completionPrediction.confidence} 
                className="progress-enhanced"
              />
            </div>
            <div>
              <h4 className="font-semibold text-green-400 mb-3">Contributing Factors</h4>
              <ul className="space-y-2">
                {predictions.completionPrediction.factors.map((factor, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Velocity Prediction Chart */}
      <Card className="content-card border-blue-400/20">
        <CardHeader>
          <CardTitle className="text-blue-400 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Learning Velocity Prediction & Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={learningVelocityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="week" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" label={{ value: 'Modules/Week', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="actual" stroke="#34d399" strokeWidth={2} name="Actual Performance" />
                <Line type="monotone" dataKey="predicted" stroke="#60a5fa" strokeWidth={2} strokeDasharray="5 5" name="AI Prediction" />
                <Line type="monotone" dataKey="optimized" stroke="#fb923c" strokeWidth={2} name="Optimized Path" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="w-4 h-1 bg-green-400 mx-auto mb-1"></div>
              <span className="text-gray-300">Actual Performance</span>
            </div>
            <div>
              <div className="w-4 h-1 bg-blue-400 border-dashed border mx-auto mb-1"></div>
              <span className="text-gray-300">AI Prediction</span>
            </div>
            <div>
              <div className="w-4 h-1 bg-orange-400 mx-auto mb-1"></div>
              <span className="text-gray-300">Optimized Path</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Risk Factors */}
        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="text-orange-400 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Predictive Risk Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {predictions.riskFactors.map((risk, index) => {
                const Icon = getRiskIcon(risk.type);
                return (
                  <div key={index} className={`p-4 rounded-lg border ${getRiskColor(risk.level)}`}>
                    <div className="flex items-start gap-3">
                      <Icon className="h-5 w-5 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1 capitalize">{risk.type} Risk - {risk.level}</h4>
                        <p className="text-sm text-gray-300 mb-2">{risk.description}</p>
                        <div className="space-y-1 text-xs">
                          <p><span className="font-medium">Impact:</span> {risk.impact}</p>
                          <p><span className="font-medium">Mitigation:</span> {risk.mitigation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Competency Prediction Radar */}
        <Card className="content-card border-purple-400/20">
          <CardHeader>
            <CardTitle className="text-purple-400 flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Competency Growth Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={competencyRadarData}>
                  <PolarGrid stroke="#374151" />
                  <PolarAngleAxis dataKey="competency" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]} 
                    tick={{ fontSize: 10, fill: '#9ca3af' }}
                    tickCount={6}
                  />
                  <Radar
                    name="Current"
                    dataKey="current"
                    stroke="#60a5fa"
                    fill="#60a5fa"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Predicted"
                    dataKey="predicted"
                    stroke="#fb923c"
                    fill="#fb923c"
                    fillOpacity={0.1}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Radar
                    name="Peer Average"
                    dataKey="peer_avg"
                    stroke="#6b7280"
                    fill="transparent"
                    strokeWidth={1}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-xs mt-4">
              <div>
                <div className="w-4 h-1 bg-blue-400 mx-auto mb-1"></div>
                <span className="text-gray-300">Current Level</span>
              </div>
              <div>
                <div className="w-4 h-1 bg-orange-400 border-dashed border mx-auto mb-1"></div>
                <span className="text-gray-300">Predicted Growth</span>
              </div>
              <div>
                <div className="w-4 h-1 bg-gray-500 mx-auto mb-1"></div>
                <span className="text-gray-300">Peer Average</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Recommendations */}
      <Card className="content-card border-yellow-400/20">
        <CardHeader>
          <CardTitle className="text-yellow-400 flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            AI-Powered Learning Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {predictions.recommendations.map((rec) => (
              <div 
                key={rec.id} 
                className={`p-4 rounded-lg border-2 ${getPriorityColor(rec.priority)} bg-gray-800/30`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-white">{rec.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(rec.priority)} bg-opacity-20`}>
                    {rec.priority}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-3">{rec.description}</p>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-medium text-green-400">Expected Impact:</span>
                    <p className="text-gray-400">{rec.expectedImpact}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Time: {rec.timeToImplement}</span>
                    <span className="text-blue-400">{rec.successProbability}% success rate</span>
                  </div>
                </div>
                <Progress value={rec.successProbability} className="mt-3" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Team Dynamics Insights */}
      <Card className="content-card border-indigo-400/20">
        <CardHeader>
          <CardTitle className="text-indigo-400 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Team Dynamics & Peer Learning Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {predictions.teamDynamics.map((insight, index) => (
              <div key={index} className="border-l-4 border-indigo-400 pl-6">
                <h4 className="font-semibold text-white mb-2">{insight.insight}</h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-indigo-400">Supporting Data:</span>
                    <p className="text-gray-400">{insight.supportingData}</p>
                  </div>
                  <div>
                    <span className="font-medium text-green-400">Recommended Action:</span>
                    <p className="text-gray-400">{insight.recommendedAction}</p>
                  </div>
                  <div>
                    <span className="font-medium text-yellow-400">Learning Impact:</span>
                    <p className="text-gray-400">{insight.impactOnLearning}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Optimization */}
      <Card className="content-card border-teal-400/20">
        <CardHeader>
          <CardTitle className="text-teal-400 flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Personalized Learning Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="font-semibold text-teal-400 mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Optimal Study Times
              </h4>
              <ul className="space-y-2">
                {predictions.learningOptimization.optimalStudyTimes.map((time, index) => (
                  <li key={index} className="text-gray-300 text-sm bg-gray-800/30 p-2 rounded">
                    {time}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-teal-400 mb-3">Preferred Content</h4>
              <ul className="space-y-2">
                {predictions.learningOptimization.preferredContentTypes.map((type, index) => (
                  <li key={index} className="text-gray-300 text-sm bg-gray-800/30 p-2 rounded">
                    {type}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-teal-400 mb-3">Learning Matches</h4>
              <ul className="space-y-2">
                {predictions.learningOptimization.socialLearningMatches.map((match, index) => (
                  <li key={index} className="text-gray-300 text-sm bg-gray-800/30 p-2 rounded">
                    {match}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-teal-400 mb-3">Adaptive Path</h4>
              <ul className="space-y-2">
                {predictions.learningOptimization.adaptivePathSuggestions.map((suggestion, index) => (
                  <li key={index} className="text-gray-300 text-sm bg-gray-800/30 p-2 rounded">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}