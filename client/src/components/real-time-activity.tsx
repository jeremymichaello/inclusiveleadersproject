import { useState, useEffect, memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Activity, CheckCircle } from "lucide-react";

interface TeamActivity {
  id: string;
  type: 'module_started' | 'module_completed' | 'user_joined' | 'note_added';
  user: {
    firstName: string;
    lastName: string;
    id: string;
  };
  data: {
    moduleTitle?: string;
    moduleId?: string;
  };
  timestamp: string;
}

interface RealTimeActivityProps {
  teamId?: string;
}

const RealTimeActivity = memo(({ teamId }: RealTimeActivityProps) => {
  const [activities, setActivities] = useState<TeamActivity[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!teamId) return;

    // Simulate WebSocket connection for now
    // In a real implementation, this would be:
    // const ws = new WebSocket(`wss://your-domain/ws/team/${teamId}`);
    
    setIsConnected(true);
    
    // Mock real-time activities
    const mockActivities: TeamActivity[] = [
      {
        id: '1',
        type: 'module_completed',
        user: { firstName: 'Sarah', lastName: 'Chen', id: 'user1' },
        data: { moduleTitle: 'Narrative Memory', moduleId: 'north-2' },
        timestamp: new Date(Date.now() - 300000).toISOString() // 5 minutes ago
      },
      {
        id: '2', 
        type: 'module_started',
        user: { firstName: 'Mike', lastName: 'Johnson', id: 'user2' },
        data: { moduleTitle: 'Purpose Activation', moduleId: 'north-4' },
        timestamp: new Date(Date.now() - 180000).toISOString() // 3 minutes ago
      },
      {
        id: '3',
        type: 'note_added',
        user: { firstName: 'Lisa', lastName: 'Wang', id: 'user3' },
        data: { moduleTitle: 'Awareness Building', moduleId: 'north-1' },
        timestamp: new Date(Date.now() - 120000).toISOString() // 2 minutes ago
      }
    ];

    setActivities(mockActivities);

    return () => {
      setIsConnected(false);
    };
  }, [teamId]);

  const getActivityIcon = (type: TeamActivity['type']) => {
    switch (type) {
      case 'module_completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'module_started':
        return <Activity className="h-4 w-4 text-blue-400" />;
      case 'user_joined':
        return <Users className="h-4 w-4 text-purple-400" />;
      case 'note_added':
        return <Activity className="h-4 w-4 text-orange-400" />;
      default:
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  const getActivityText = (activity: TeamActivity) => {
    const userName = `${activity.user.firstName} ${activity.user.lastName}`;
    switch (activity.type) {
      case 'module_completed':
        return `${userName} completed "${activity.data.moduleTitle}"`;
      case 'module_started':
        return `${userName} started "${activity.data.moduleTitle}"`;
      case 'user_joined':
        return `${userName} joined the team`;
      case 'note_added':
        return `${userName} added notes to "${activity.data.moduleTitle}"`;
      default:
        return `${userName} performed an activity`;
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return time.toLocaleDateString();
  };

  if (!teamId) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-6 text-center">
          <Users className="h-8 w-8 mx-auto mb-2 text-gray-500" />
          <p className="text-sm text-gray-400">Join a team to see real-time activity</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-orange-400 flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Team Activity
          </CardTitle>
          <Badge variant={isConnected ? "default" : "secondary"} className="text-xs">
            {isConnected ? "Live" : "Offline"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-2 rounded-lg bg-gray-700/30">
              {getActivityIcon(activity.type)}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-300 leading-relaxed">
                  {getActivityText(activity)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatTime(activity.timestamp)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400 text-center py-4">
            No recent team activity
          </p>
        )}
      </CardContent>
    </Card>
  );
});

RealTimeActivity.displayName = "RealTimeActivity";
export default RealTimeActivity;