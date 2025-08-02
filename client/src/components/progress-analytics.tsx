import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Calendar, Clock, Target, TrendingUp, BookOpen } from "lucide-react";

interface AnalyticsData {
  totalTimeSpent: number;
  completedModules: number;
  totalModules: number;
  streakDays: number;
  averageSessionTime: number;
  weeklyProgress: Array<{
    week: string;
    modulesCompleted: number;
    timeSpent: number;
  }>;
  unitProgress: Array<{
    unitId: string;
    unitName: string;
    completed: number;
    total: number;
  }>;
}

interface ProgressAnalyticsProps {
  userId: string;
}

const ProgressAnalytics = memo(({ userId }: ProgressAnalyticsProps) => {
  const { data: analytics } = useQuery<AnalyticsData>({
    queryKey: [`/api/analytics/progress`],
    retry: false,
  });

  // Mock data for demonstration
  const mockAnalytics: AnalyticsData = {
    totalTimeSpent: 420, // minutes
    completedModules: 7,
    totalModules: 32,
    streakDays: 5,
    averageSessionTime: 35,
    weeklyProgress: [
      { week: "Week 1", modulesCompleted: 2, timeSpent: 120 },
      { week: "Week 2", modulesCompleted: 3, timeSpent: 180 },
      { week: "Week 3", modulesCompleted: 2, timeSpent: 120 },
    ],
    unitProgress: [
      { unitId: "north", unitName: "NORTH: Sense", completed: 3, total: 8 },
      { unitId: "east", unitName: "EAST: Track", completed: 2, total: 8 },
      { unitId: "south", unitName: "SOUTH: Align", completed: 1, total: 8 },
      { unitId: "west", unitName: "WEST: Repair, Restore, Rejoice", completed: 1, total: 8 },
    ]
  };

  const data = analytics || mockAnalytics;
  const completionRate = Math.round((data.completedModules / data.totalModules) * 100);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Progress</p>
                <p className="text-2xl font-bold text-orange-400">{completionRate}%</p>
              </div>
              <Target className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Time Invested</p>
                <p className="text-2xl font-bold text-blue-400">{Math.round(data.totalTimeSpent / 60)}h</p>
              </div>
              <Clock className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Learning Streak</p>
                <p className="text-2xl font-bold text-green-400">{data.streakDays} days</p>
              </div>
              <Calendar className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Avg Session</p>
                <p className="text-2xl font-bold text-purple-400">{data.averageSessionTime}min</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Unit Progress */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-orange-400 flex items-center gap-2">
            <BarChart className="h-5 w-5" />
            Progress by Unit
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.unitProgress.map((unit) => {
            const progress = (unit.completed / unit.total) * 100;
            return (
              <div key={unit.unitId} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-300">{unit.unitName}</span>
                  <Badge variant="outline" className="text-xs">
                    {unit.completed}/{unit.total}
                  </Badge>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-orange-400 to-orange-500 h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Weekly Progress Trend */}
      <Card className="bg-gray-800/50 border-gray-700"> 
        <CardHeader>
          <CardTitle className="text-orange-400 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Weekly Progress Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.weeklyProgress.map((week, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center text-gray-900 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-300">{week.week}</p>
                    <p className="text-sm text-gray-500">{week.modulesCompleted} modules completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-orange-400 font-medium">{Math.round(week.timeSpent / 60)}h {week.timeSpent % 60}m</p>
                  <p className="text-xs text-gray-500">Time spent</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights & Recommendations */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-orange-400">Smart Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <p className="text-sm text-blue-400 font-medium">🎯 Great Progress!</p>
            <p className="text-xs text-gray-300 mt-1">
              You're {completionRate}% through your learning journey. Keep up the momentum!
            </p>
          </div>
          
          {data.streakDays >= 3 && (
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <p className="text-sm text-green-400 font-medium">🔥 On Fire!</p>
              <p className="text-xs text-gray-300 mt-1">
                {data.streakDays}-day learning streak! Consistency is key to mastery.
              </p>
            </div>
          )}

          <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
            <p className="text-sm text-orange-400 font-medium">💡 Next Steps</p>
            <p className="text-xs text-gray-300 mt-1">
              Focus on the EAST unit next to balance your leadership development across all areas.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

ProgressAnalytics.displayName = "ProgressAnalytics";
export default ProgressAnalytics;