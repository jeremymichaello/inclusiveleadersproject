import { memo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, AlertTriangle, Lightbulb, X, ChevronRight, Sparkles } from "lucide-react";

interface AIInsight {
  id: string;
  type: "risk_alert" | "opportunity" | "recommendation" | "prediction";
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  confidence: number;
  actionable: boolean;
  quickAction?: string;
}

interface AIInsightsWidgetProps {
  insights: AIInsight[];
  onInsightAction?: (insightId: string, action: string) => void;
  onDismiss?: (insightId: string) => void;
  className?: string;
}

const AIInsightsWidget = memo(({ 
  insights, 
  onInsightAction, 
  onDismiss, 
  className = "" 
}: AIInsightsWidgetProps) => {
  const [dismissedInsights, setDismissedInsights] = useState<Set<string>>(new Set());

  const getTypeIcon = (type: AIInsight["type"]) => {
    switch (type) {
      case "risk_alert":
        return <AlertTriangle className="h-4 w-4 text-red-400" />;
      case "opportunity":
        return <Sparkles className="h-4 w-4 text-green-400" />;
      case "prediction":
        return <Brain className="h-4 w-4 text-blue-400" />;
      case "recommendation":
        return <Lightbulb className="h-4 w-4 text-yellow-400" />;
      default:
        return <Brain className="h-4 w-4 text-purple-400" />;
    }
  };

  const getPriorityColor = (priority: AIInsight["priority"]) => {
    switch (priority) {
      case "critical":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-300 border-green-500/30";
    }
  };

  const handleDismiss = (insightId: string) => {
    setDismissedInsights(prev => {
      const newSet = new Set(prev);
      newSet.add(insightId);
      return newSet;
    });
    onDismiss?.(insightId);
  };

  const handleAction = (insightId: string, action: string) => {
    onInsightAction?.(insightId, action);
  };

  const visibleInsights = insights.filter(insight => !dismissedInsights.has(insight.id));

  if (visibleInsights.length === 0) {
    return null;
  }

  // Show only top 3 most important insights
  const displayInsights = visibleInsights
    .sort((a, b) => {
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    })
    .slice(0, 3);

  return (
    <Card className={`bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border border-purple-700/30 ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-purple-400 flex items-center gap-2">
          <Brain className="h-5 w-5" />
          AI Insights
          <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 text-xs">
            {visibleInsights.length} active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {displayInsights.map((insight) => (
          <div
            key={insight.id}
            className="relative bg-gray-800/50 border border-gray-700/50 rounded-lg p-4 hover:border-purple-500/30 transition-colors"
          >
            <button
              onClick={() => handleDismiss(insight.id)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-300 transition-colors rounded-full p-1 hover:bg-gray-700"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-3 mb-3">
              {getTypeIcon(insight.type)}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-200 text-sm">{insight.title}</h4>
                  <Badge className={getPriorityColor(insight.priority)}>
                    {insight.priority}
                  </Badge>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{insight.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>Confidence: {insight.confidence}%</span>
                {insight.actionable && (
                  <Badge variant="outline" className="text-blue-300 border-blue-500/30">
                    Actionable
                  </Badge>
                )}
              </div>

              {insight.quickAction && (
                <Button
                  size="sm"
                  onClick={() => handleAction(insight.id, insight.quickAction!)}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                >
                  <Zap className="h-3 w-3 mr-1" />
                  {insight.quickAction}
                </Button>
              )}
            </div>
          </div>
        ))}

        {visibleInsights.length > 3 && (
          <div className="text-center pt-2">
            <Button
              variant="outline"
              size="sm"
              className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
            >
              View {visibleInsights.length - 3} More Insights
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

AIInsightsWidget.displayName = "AIInsightsWidget";
export default AIInsightsWidget;