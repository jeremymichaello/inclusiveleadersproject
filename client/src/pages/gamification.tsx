import { useState, memo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Trophy,
  Zap,
  Target,
  Calendar,
  Users,
  Award,
  Star,
  Flame,
  CheckCircle,
  PlayCircle,
  BookOpen,
  TrendingUp,
  Clock,
  User,
  Crown,
  Heart,
  MessageSquare,
  Brain,
  Shield,
  Lightbulb,
  GitBranch,
  Settings,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import BadgeShowcase from "@/components/badge-showcase.tsx";
import StreakTracker from "@/components/streak-tracker.tsx";
import LeadershipSimulation from "@/components/leadership-simulation.tsx";

interface UserGamificationStats {
  totalPoints: number;
  level: number;
  levelProgress: number;
  badgesEarned: number;
  totalBadges: number;
  currentStreak: number;
  longestStreak: number;
  weeklyGoalProgress: number;
  simulationsCompleted: number;
  leaderboardRank: number;
}

interface TeamGamificationStats {
  teamRank: number;
  teamStreak: number;
  teamPoints: number;
  challengesWon: number;
  activeChallenges: number;
}

const Gamification = memo(() => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  const { data: userStats } = useQuery<UserGamificationStats>({
    queryKey: ["/api/gamification/user-stats"],
    retry: false,
  });

  const { data: teamStats } = useQuery<TeamGamificationStats>({
    queryKey: ["/api/gamification/team-stats"],
    retry: false,
  });

  // Mock gamification data
  const mockUserStats: UserGamificationStats = userStats || {
    totalPoints: 2850,
    level: 7,
    levelProgress: 65,
    badgesEarned: 12,
    totalBadges: 24,
    currentStreak: 8,
    longestStreak: 23,
    weeklyGoalProgress: 72,
    simulationsCompleted: 6,
    leaderboardRank: 4
  };

  const mockTeamStats: TeamGamificationStats = teamStats || {
    teamRank: 2,
    teamStreak: 15,
    teamPoints: 11240,
    challengesWon: 3,
    activeChallenges: 2
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-auto custom-vertical-scrollbar bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <button className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Dashboard
                </button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Trophy className="h-8 w-8 text-yellow-400" />
                  Gamification Hub
                </h1>
                <p className="text-gray-400">Achievements, streaks, and leadership challenges</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center p-3 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Crown className="h-5 w-5 text-yellow-400" />
                  <span className="text-yellow-400 font-bold">Level {mockUserStats.level}</span>
                </div>
                <Progress value={mockUserStats.levelProgress} className="h-2 w-24" />
                <p className="text-xs text-yellow-300 mt-1">{mockUserStats.levelProgress}% to next level</p>
              </div>
              
              <div className="text-center p-3 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="h-5 w-5 text-purple-400" />
                  <span className="text-purple-400 font-bold">{mockUserStats.totalPoints.toLocaleString()}</span>
                </div>
                <p className="text-xs text-purple-300">Total Points</p>
              </div>
            </div>
          </div>

          {/* Quick Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <div className="text-center p-4 bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30 rounded-lg">
              <Award className="h-6 w-6 mx-auto mb-2 text-green-400" />
              <p className="text-2xl font-bold text-green-400">{mockUserStats.badgesEarned}</p>
              <p className="text-xs text-green-300">Badges Earned</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/30 rounded-lg">
              <Flame className="h-6 w-6 mx-auto mb-2 text-orange-400" />
              <p className="text-2xl font-bold text-orange-400">{mockUserStats.currentStreak}</p>
              <p className="text-xs text-orange-300">Day Streak</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-blue-400" />
              <p className="text-2xl font-bold text-blue-400">{mockUserStats.weeklyGoalProgress}%</p>
              <p className="text-xs text-blue-300">Weekly Goal</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30 rounded-lg">
              <PlayCircle className="h-6 w-6 mx-auto mb-2 text-purple-400" />
              <p className="text-2xl font-bold text-purple-400">{mockUserStats.simulationsCompleted}</p>
              <p className="text-xs text-purple-300">Simulations</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-pink-900/30 to-red-900/30 border border-pink-700/30 rounded-lg">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-pink-400" />
              <p className="text-2xl font-bold text-pink-400">#{mockUserStats.leaderboardRank}</p>
              <p className="text-xs text-pink-300">Leaderboard</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-teal-900/30 to-green-900/30 border border-teal-700/30 rounded-lg">
              <Users className="h-6 w-6 mx-auto mb-2 text-teal-400" />
              <p className="text-2xl font-bold text-teal-400">#{mockTeamStats.teamRank}</p>
              <p className="text-xs text-teal-300">Team Rank</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gamification Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="badges" className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                Badges & Achievements
              </TabsTrigger>
              <TabsTrigger value="streaks" className="flex items-center gap-2">
                <Flame className="h-4 w-4" />
                Streaks & Habits
              </TabsTrigger>
              <TabsTrigger value="simulations" className="flex items-center gap-2">
                <PlayCircle className="h-4 w-4" />
                Leadership Theater
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Personal Progress */}
                <Card className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border border-yellow-700/30">
                  <CardHeader>
                    <CardTitle className="text-yellow-400 flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Personal Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Current Level</span>
                      <div className="flex items-center gap-2">
                        <Crown className="h-4 w-4 text-yellow-400" />
                        <span className="text-yellow-400 font-bold">Level {mockUserStats.level}</span>
                      </div>
                    </div>
                    <Progress value={mockUserStats.levelProgress} className="h-3" />
                    <p className="text-sm text-gray-400">{mockUserStats.levelProgress}% progress to Level {mockUserStats.level + 1}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <Star className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                        <p className="text-lg font-bold text-purple-400">{mockUserStats.totalPoints.toLocaleString()}</p>
                        <p className="text-xs text-gray-400">Total Points</p>
                      </div>
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <Award className="h-6 w-6 mx-auto mb-2 text-green-400" />
                        <p className="text-lg font-bold text-green-400">{mockUserStats.badgesEarned}/{mockUserStats.totalBadges}</p>
                        <p className="text-xs text-gray-400">Badges</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Team Performance */}
                <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-700/30">
                  <CardHeader>
                    <CardTitle className="text-blue-400 flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Team Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Team Ranking</span>
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-blue-400" />
                        <span className="text-blue-400 font-bold">#{mockTeamStats.teamRank}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <Flame className="h-6 w-6 mx-auto mb-2 text-orange-400" />
                        <p className="text-lg font-bold text-orange-400">{mockTeamStats.teamStreak}</p>
                        <p className="text-xs text-gray-400">Team Streak</p>
                      </div>
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <Star className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
                        <p className="text-lg font-bold text-yellow-400">{mockTeamStats.teamPoints.toLocaleString()}</p>
                        <p className="text-xs text-gray-400">Team Points</p>
                      </div>
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <CheckCircle className="h-6 w-6 mx-auto mb-2 text-green-400" />
                        <p className="text-lg font-bold text-green-400">{mockTeamStats.challengesWon}</p>
                        <p className="text-xs text-gray-400">Challenges Won</p>
                      </div>
                      <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                        <Zap className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                        <p className="text-lg font-bold text-purple-400">{mockTeamStats.activeChallenges}</p>
                        <p className="text-xs text-gray-400">Active Challenges</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Achievements */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-green-900/20 border border-green-700/30 rounded-lg">
                      <MessageSquare className="h-8 w-8 text-green-400" />
                      <div>
                        <h4 className="font-semibold text-green-400">Discussion Starter</h4>
                        <p className="text-xs text-gray-400">Started 5 meaningful discussions</p>
                        <p className="text-xs text-green-300">+100 points</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-900/20 border border-blue-700/30 rounded-lg">
                      <Users className="h-8 w-8 text-blue-400" />
                      <div>
                        <h4 className="font-semibold text-blue-400">Team Collaborator</h4>
                        <p className="text-xs text-gray-400">Participated in 10 team activities</p>
                        <p className="text-xs text-blue-300">+150 points</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-orange-900/20 border border-orange-700/30 rounded-lg">
                      <Flame className="h-8 w-8 text-orange-400" />
                      <div>
                        <h4 className="font-semibold text-orange-400">Week Warrior</h4>
                        <p className="text-xs text-gray-400">7-day learning streak</p>
                        <p className="text-xs text-orange-300">+75 points</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="badges" className="space-y-6">
              <BadgeShowcase />
            </TabsContent>

            <TabsContent value="streaks" className="space-y-6">
              <StreakTracker 
                currentStreak={mockUserStats.currentStreak}
                longestStreak={mockUserStats.longestStreak}
                weeklyGoalProgress={mockUserStats.weeklyGoalProgress}
                teamStreak={mockTeamStats.teamStreak}
              />
            </TabsContent>

            <TabsContent value="simulations" className="space-y-6">
              <LeadershipSimulation 
                completedSimulations={mockUserStats.simulationsCompleted}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
});

Gamification.displayName = "Gamification";
export default Gamification;