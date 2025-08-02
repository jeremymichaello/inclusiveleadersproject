import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare, TrendingUp, Target, Award, Calendar } from "lucide-react";
import AnalyticsChart from "./analytics-chart";

interface TeamCollaborationData {
  teamId: string;
  teamName: string;
  memberCount: number;
  averageProgress: number;
  totalDiscussions: number;
  totalPolls: number;
  collaborationScore: number;
  activityTrend: { name: string; value: number }[];
  memberEngagement: { name: string; value: number }[];
  lastActivity: string;
}

interface TeamCollaborationChartProps {
  teamData: TeamCollaborationData;
  className?: string;
}

const TeamCollaborationChart = memo(({ teamData, className = "" }: TeamCollaborationChartProps) => {
  const getCollaborationLevel = (score: number) => {
    if (score >= 80) return { label: "Excellent", color: "bg-green-500/20 text-green-300 border-green-500/30" };
    if (score >= 60) return { label: "Good", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" };
    if (score >= 40) return { label: "Fair", color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" };
    return { label: "Needs Improvement", color: "bg-red-500/20 text-red-300 border-red-500/30" };
  };

  const collaborationLevel = getCollaborationLevel(teamData.collaborationScore);

  return (
    <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-blue-400">{teamData.teamName}</CardTitle>
              <p className="text-gray-400 text-sm">{teamData.memberCount} active members</p>
            </div>
          </div>
          <Badge className={collaborationLevel.color}>
            {collaborationLevel.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <Target className="h-6 w-6 mx-auto mb-2 text-blue-400" />
            <p className="text-2xl font-bold text-blue-400">{teamData.averageProgress}%</p>
            <p className="text-xs text-gray-400">Avg Progress</p>
          </div>
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <MessageSquare className="h-6 w-6 mx-auto mb-2 text-green-400" />
            <p className="text-2xl font-bold text-green-400">{teamData.totalDiscussions}</p>
            <p className="text-xs text-gray-400">Discussions</p>
          </div>
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <Award className="h-6 w-6 mx-auto mb-2 text-purple-400" />
            <p className="text-2xl font-bold text-purple-400">{teamData.totalPolls}</p>
            <p className="text-xs text-gray-400">Team Polls</p>
          </div>
          <div className="text-center p-4 bg-gray-700/30 rounded-lg">
            <TrendingUp className="h-6 w-6 mx-auto mb-2 text-orange-400" />
            <p className="text-2xl font-bold text-orange-400">{teamData.collaborationScore}</p>
            <p className="text-xs text-gray-400">Collaboration Score</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Team Activity Trend */}
          <div className="bg-gray-700/20 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-400" />
              Activity Trend
            </h4>
            <AnalyticsChart 
              type="line"
              data={teamData.activityTrend}
              title=""
              height={200}
            />
          </div>

          {/* Member Engagement */}
          <div className="bg-gray-700/20 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-green-400" />
              Member Engagement
            </h4>
            <AnalyticsChart 
              type="bar"
              data={teamData.memberEngagement}
              title=""
              height={200}
            />
          </div>
        </div>

        {/* Last Activity */}
        <div className="flex items-center justify-between p-4 bg-gray-700/20 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-300">Last team activity</span>
          </div>
          <span className="text-blue-300 font-medium">
            {new Date(teamData.lastActivity).toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
});

TeamCollaborationChart.displayName = "TeamCollaborationChart";
export default TeamCollaborationChart;