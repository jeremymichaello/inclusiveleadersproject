import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Target, TrendingUp, Users, Clock, Award } from "lucide-react";

interface LearningInsight {
  id: string;
  type: "recommendation" | "achievement" | "trend" | "collaboration";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  actionable: boolean;
  data?: any;
}

interface LearningInsightsProps {
  insights: LearningInsight[];
  className?: string;
}

const LearningInsights = memo(({ insights, className = "" }: LearningInsightsProps) => {
  const getInsightIcon = (type: LearningInsight["type"]) => {
    switch (type) {
      case "recommendation":
        return <Target className="h-5 w-5 text-blue-400" />;
      case "achievement":
        return <Award className="h-5 w-5 text-yellow-400" />;
      case "trend":    
        return <TrendingUp className="h-5 w-5 text-green-400" />;
      case "collaboration":
        return <Users className="h-5 w-5 text-purple-400" />;
      default:
        return <Lightbulb className="h-5 w-5 text-orange-400" />;
    }
  };

  const getPriorityColor = (priority: LearningInsight["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-300 border-green-500/30";
    }
  };

  const getTypeLabel = (type: LearningInsight["type"]) => {
    switch (type) {
      case "recommendation":
        return "Recommendation";
      case "achievement":
        return "Achievement";
      case "trend":
        return "Trend Analysis";
      case "collaboration":
        return "Team Insight";
      default:
        return "Insight";
    }
  };

  if (insights.length === 0) {
    return (
      <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
        <CardContent className="p-8 text-center">
          <Lightbulb className="h-12 w-12 mx-auto mb-4 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-300 mb-2">No Insights Yet</h3>
          <p className="text-gray-400">
            Complete more modules and engage with your team to unlock personalized learning insights.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-400">
          <Lightbulb className="h-5 w-5" />
          Learning Insights
          <Badge variant="outline" className="ml-2">
            {insights.length} insights
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="bg-gray-700/30 border border-gray-600/50 rounded-lg p-4 hover:border-orange-400/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                {getInsightIcon(insight.type)}
                <div>
                  <h4 className="font-semibold text-gray-200">{insight.title}</h4>
                  <p className="text-sm text-gray-400">{getTypeLabel(insight.type)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getPriorityColor(insight.priority)}>
                  {insight.priority}
                </Badge>
                {insight.actionable && (
                  <Badge variant="outline" className="text-blue-300 border-blue-500/30">
                    Actionable
                  </Badge>
                )}
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-3">
              {insight.description}
            </p>

            {insight.data && (
              <div className="flex items-center gap-4 text-sm text-gray-400">
                {insight.data.timeFrame && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {insight.data.timeFrame}
                  </div>
                )}
                {insight.data.modules && (
                  <div>
                    {insight.data.modules} modules affected
                  </div>
                )}
                {insight.data.improvement && (
                  <div className="text-green-400">
                    +{insight.data.improvement}% improvement potential
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
});

LearningInsights.displayName = "LearningInsights";
export default LearningInsights;