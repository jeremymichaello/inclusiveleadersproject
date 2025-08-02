import { memo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Flame, 
  Calendar,
  Target,
  Trophy,
  TrendingUp,
  Clock,
  Users,
  Zap,
  Star,
  CheckCircle,
  XCircle,
  Award,
  Activity,
  Sparkles
} from "lucide-react";

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  streakHistory: { date: string; active: boolean }[];
  weeklyGoal: number;
  weeklyProgress: number;
  dailyGoals: {
    modules: { target: number; completed: number };
    discussions: { target: number; completed: number };
    reflections: { target: number; completed: number };
  };
}

interface TeamChallenge {
  id: string;
  title: string;
  description: string;
  type: "streak" | "collective" | "competition";
  status: "active" | "completed" | "upcoming";
  startDate: string;
  endDate: string;
  participants: number;
  progress: number;
  reward: string;
  userParticipating: boolean;
}

interface HabitData {
  id: string;
  name: string;
  description: string;
  streak: number;
  target: number;
  progress: number;
  lastCompleted: string;
  category: "learning" | "collaboration" | "reflection" | "leadership";
}

interface StreakTrackerProps {
  currentStreak: number;
  longestStreak: number;
  weeklyGoalProgress: number;
  teamStreak: number;
  className?: string;
}

const StreakTracker = memo(({ 
  currentStreak, 
  longestStreak, 
  weeklyGoalProgress, 
  teamStreak,
  className = "" 
}: StreakTrackerProps) => {
  const [activeTab, setActiveTab] = useState<"personal" | "team" | "habits">("personal");

  const { data: streakData } = useQuery<StreakData>({
    queryKey: ["/api/gamification/streak-data"],
    retry: false,
  });

  const { data: teamChallenges = [] } = useQuery<TeamChallenge[]>({
    queryKey: ["/api/gamification/team-challenges"],
    retry: false,
  });

  const { data: habits = [] } = useQuery<HabitData[]>({
    queryKey: ["/api/gamification/habits"],
    retry: false,
  });

  // Mock streak data
  const mockStreakData: StreakData = streakData || {
    currentStreak: currentStreak,
    longestStreak: longestStreak,
    streakHistory: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString(),
      active: Math.random() > 0.2 // 80% activity rate
    })),
    weeklyGoal: 5,
    weeklyProgress: weeklyGoalProgress,
    dailyGoals: {
      modules: { target: 1, completed: 1 },
      discussions: { target: 2, completed: 1 },
      reflections: { target: 1, completed: 0 }
    }
  };

  const mockTeamChallenges: TeamChallenge[] = teamChallenges.length > 0 ? teamChallenges : [
    {
      id: "1",
      title: "Team Learning Sprint",
      description: "Complete 50 modules collectively within 7 days",
      type: "collective",
      status: "active",
      startDate: new Date(Date.now() - 259200000).toISOString(),
      endDate: new Date(Date.now() + 345600000).toISOString(),
      participants: 12,
      progress: 68,
      reward: "Team Achievement Badge + 500 points each",
      userParticipating: true
    },
    {
      id: "2",
      title: "Consistency Champions",
      description: "Maintain a 7-day learning streak as a team",
      type: "streak",
      status: "active",
      startDate: new Date(Date.now() - 518400000).toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString(),
      participants: 8,
      progress: 85,
      reward: "Streak Master Badge + XP Boost",
      userParticipating: true
    },
    {
      id: "3",
      title: "Innovation Contest",
      description: "Most creative solutions to leadership scenarios",
      type: "competition",
      status: "upcoming",
      startDate: new Date(Date.now() + 604800000).toISOString(),
      endDate: new Date(Date.now() + 1209600000).toISOString(),
      participants: 0,
      progress: 0,
      reward: "Innovation Leader Badge + Premium Resources",
      userParticipating: false
    }
  ];

  const mockHabits: HabitData[] = habits.length > 0 ? habits : [
    {
      id: "1",
      name: "Daily Learning",
      description: "Complete at least one module per day",
      streak: 8,
      target: 30,
      progress: 27,
      lastCompleted: new Date().toISOString(),
      category: "learning"
    },
    {
      id: "2",
      name: "Peer Interaction",
      description: "Engage in team discussions daily",
      streak: 5,
      target: 14,
      progress: 36,
      lastCompleted: new Date(Date.now() - 86400000).toISOString(),
      category: "collaboration"
    },
    {
      id: "3",
      name: "Reflection Practice",
      description: "Write thoughtful reflections",
      streak: 3,
      target: 7,
      progress: 43,
      lastCompleted: new Date().toISOString(),
      category: "reflection"
    },
    {
      id: "4",
      name: "Leadership Growth",
      description: "Practice leadership skills daily",
      streak: 2,
      target: 21,
      progress: 10,
      lastCompleted: new Date(Date.now() - 172800000).toISOString(),
      category: "leadership"
    }
  ];

  const getStreakColor = (streak: number) => {
    if (streak === 0) return "text-gray-400";
    if (streak < 7) return "text-orange-400";
    if (streak < 14) return "text-blue-400";
    if (streak < 30) return "text-purple-400";
    return "text-yellow-400";
  };

  const getHabitCategoryColor = (category: string) => {
    switch (category) {
      case "learning":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "collaboration":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "reflection":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "leadership":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getChallengeStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "completed":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "upcoming":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Streak Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/30">
          <CardContent className="p-4 text-center">
            <Flame className="h-8 w-8 mx-auto mb-2 text-orange-400" />
            <p className={`text-2xl font-bold ${getStreakColor(mockStreakData.currentStreak)}`}>
              {mockStreakData.currentStreak}
            </p>
            <p className="text-xs text-orange-300">Current Streak</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
            <p className="text-2xl font-bold text-yellow-400">{mockStreakData.longestStreak}</p>
            <p className="text-xs text-yellow-300">Best Streak</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-green-400" />
            <p className="text-2xl font-bold text-green-400">{mockStreakData.weeklyProgress}%</p>
            <p className="text-xs text-green-300">Weekly Goal</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-blue-400" />
            <p className="text-2xl font-bold text-blue-400">{teamStreak}</p>
            <p className="text-xs text-blue-300">Team Streak</p>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        {[
          { id: "personal", label: "Personal Streaks", icon: Flame },
          { id: "team", label: "Team Challenges", icon: Users },
          { id: "habits", label: "Habit Tracking", icon: Activity }
        ].map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant={activeTab === id ? "default" : "outline"}
            onClick={() => setActiveTab(id as any)}
            className={`flex items-center gap-2 ${
              activeTab === id ? 'bg-orange-600' : 'border-gray-600'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        ))}
      </div>

      {/* Personal Streaks Tab */}
      {activeTab === "personal" && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Streak Calendar */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-orange-400 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Activity Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                  <div key={day} className="text-center text-xs text-gray-400 font-medium py-2">
                    {day}
                  </div>
                ))}
                {mockStreakData.streakHistory.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-sm flex items-center justify-center text-xs ${
                      day.active
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    {new Date(day.date).getDate()}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Daily Goals */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-blue-400 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Today's Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-gray-300">Complete Modules</span>
                  </div>
                  <span className="text-green-400 font-semibold">
                    {mockStreakData.dailyGoals.modules.completed}/{mockStreakData.dailyGoals.modules.target}
                  </span>
                </div>
                <Progress 
                  value={(mockStreakData.dailyGoals.modules.completed / mockStreakData.dailyGoals.modules.target) * 100} 
                  className="h-2" 
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-orange-400" />
                    <span className="text-gray-300">Join Discussions</span>
                  </div>
                  <span className="text-orange-400 font-semibold">
                    {mockStreakData.dailyGoals.discussions.completed}/{mockStreakData.dailyGoals.discussions.target}
                  </span>
                </div>
                <Progress 
                  value={(mockStreakData.dailyGoals.discussions.completed / mockStreakData.dailyGoals.discussions.target) * 100} 
                  className="h-2" 
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-red-400" />
                    <span className="text-gray-300">Write Reflections</span>
                  </div>
                  <span className="text-red-400 font-semibold">
                    {mockStreakData.dailyGoals.reflections.completed}/{mockStreakData.dailyGoals.reflections.target}
                  </span>
                </div>
                <Progress 
                  value={(mockStreakData.dailyGoals.reflections.completed / mockStreakData.dailyGoals.reflections.target) * 100} 
                  className="h-2" 
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Team Challenges Tab */}
      {activeTab === "team" && (
        <div className="space-y-4">
          {mockTeamChallenges.map((challenge) => (
            <Card key={challenge.id} className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-200">{challenge.title}</h4>
                      <Badge className={getChallengeStatusColor(challenge.status)}>
                        {challenge.status}
                      </Badge>
                      {challenge.userParticipating && (
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          Participating
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{challenge.description}</p>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-blue-400" />
                        <span className="text-gray-300">{challenge.participants} participants</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-green-400" />
                        <span className="text-gray-300">
                          {new Date(challenge.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-yellow-400" />
                        <span className="text-gray-300">{challenge.reward}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {challenge.status === "active" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 text-sm">Progress</span>
                      <span className="text-green-400 font-semibold">{challenge.progress}%</span>
                    </div>
                    <Progress value={challenge.progress} className="h-3" />
                  </div>
                )}

                {challenge.status === "upcoming" && (
                  <div className="text-center">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Habits Tab */}
      {activeTab === "habits" && (
        <div className="grid md:grid-cols-2 gap-4">
          {mockHabits.map((habit) => (
            <Card key={habit.id} className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-200 mb-1">{habit.name}</h4>
                    <p className="text-xs text-gray-400 mb-2">{habit.description}</p>
                    <Badge className={getHabitCategoryColor(habit.category)}>
                      {habit.category}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <div className={`text-lg font-bold ${getStreakColor(habit.streak)}`}>
                      {habit.streak}
                    </div>
                    <div className="text-xs text-gray-400">day streak</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Progress to {habit.target}-day goal</span>
                    <span className="text-xs text-blue-400">{habit.progress}%</span>
                  </div>
                  <Progress value={habit.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="text-gray-500">
                    Last: {new Date(habit.lastCompleted).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-1">
                    <Flame className="h-3 w-3 text-orange-400" />
                    <span className="text-orange-400">{habit.streak} days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
});

StreakTracker.displayName = "StreakTracker";
export default StreakTracker;