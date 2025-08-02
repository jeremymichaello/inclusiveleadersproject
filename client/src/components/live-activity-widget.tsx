import { memo, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, Users, Target, MessageSquare, Award, PlayCircle, Eye, Pause, Play } from "lucide-react";

interface LiveActivity {
  id: string;
  userId: string;
  userName: string;
  type: "module_start" | "module_complete" | "discussion_post" | "peer_recognition" | "team_join" | "achievement_unlock";
  description: string;
  timestamp: string;
  metadata?: any;
}

interface LiveActivityWidgetProps {
  maxItems?: number;
  autoRefresh?: boolean;
  refreshInterval?: number;
  className?: string;
}

const LiveActivityWidget = memo(({ 
  maxItems = 5, 
  autoRefresh = true, 
  refreshInterval = 10000,
  className = "" 
}: LiveActivityWidgetProps) => {
  const [isPaused, setIsPaused] = useState(false);

  const { data: activities = [], isLoading } = useQuery<LiveActivity[]>({
    queryKey: ["/api/realtime/activities"],
    retry: false,
    refetchInterval: autoRefresh && !isPaused ? refreshInterval : false,
  });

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
        return <Award className="h-4 w-4 text-orange-400" />;
      case "team_join":
        return <Users className="h-4 w-4 text-cyan-400" />;
      default:
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  const getActivityColor = (type: LiveActivity["type"]) => {
    switch (type) {
      case "module_complete":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "module_start":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "discussion_post":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "peer_recognition":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "achievement_unlock":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "team_join":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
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
    if (diffMins === 1) return "1 min ago";
    if (diffMins < 60) return `${diffMins} mins ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return "1 hour ago";
    return `${diffHours} hours ago`;
  };

  const recentActivities = activities.slice(0, maxItems);

  if (isLoading) {
    return (
      <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-700 rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-green-400 flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live Activity
            <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-gray-500' : 'bg-green-400 animate-pulse'}`}></div>
          </CardTitle>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsPaused(!isPaused)}
            className="border-gray-600"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {recentActivities.length === 0 ? (
          <div className="text-center py-8">
            <Activity className="h-12 w-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">No recent activity</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
              >
                <div className="mt-0.5">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-200 truncate">
                      {activity.userName}
                    </p>
                    <Badge className={getActivityColor(activity.type)}>
                      {activity.type.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {activity.description}
                  </p>
                  <p className="text-xs text-green-300 mt-1">
                    {formatTimeAgo(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activities.length > maxItems && (
          <div className="text-center mt-4">
            <Button size="sm" variant="outline" className="border-gray-600 text-gray-300">
              <Eye className="h-4 w-4 mr-2" />
              View All Activity
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

LiveActivityWidget.displayName = "LiveActivityWidget";
export default LiveActivityWidget;