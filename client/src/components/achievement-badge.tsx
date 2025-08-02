import { memo } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star, Target, Users, Flame, Calendar } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  type: 'completion' | 'streak' | 'collaboration' | 'milestone' | 'consistency';
  icon: string;
  earnedAt?: string;
  progress?: number;
  total?: number;
}

interface AchievementBadgeProps {
  achievements: Achievement[];
  showAll?: boolean;
}

const AchievementBadge = memo(({ achievements, showAll = false }: AchievementBadgeProps) => {
  const getAchievementIcon = (type: Achievement['type']) => {
    switch (type) {
      case 'completion':
        return <Trophy className="h-4 w-4" />;
      case 'streak':
        return <Flame className="h-4 w-4" />;
      case 'collaboration':
        return <Users className="h-4 w-4" />;
      case 'milestone':
        return <Star className="h-4 w-4" />;
      case 'consistency':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Target className="h-4 w-4" />;
    }
  };

  const getAchievementColor = (type: Achievement['type']) => {
    switch (type) {
      case 'completion':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'streak':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'collaboration':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'milestone':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'consistency':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const earnedAchievements = achievements.filter(a => a.earnedAt);
  const inProgressAchievements = achievements.filter(a => !a.earnedAt && a.progress !== undefined);

  if (!showAll && earnedAchievements.length === 0) {
    return null;
  }

  return (
    <Card className="bg-gray-800/50 border-gray-700 mt-6">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="h-5 w-5 text-orange-400" />
          <h3 className="font-semibold text-orange-400">Achievements</h3>
        </div>

        {/* Earned Achievements */}
        {earnedAchievements.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-300 mb-3">Earned</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {earnedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-3 p-3 bg-gray-700/50 rounded-lg"
                >
                  <div className={`p-2 rounded-lg border ${getAchievementColor(achievement.type)}`}>
                    {getAchievementIcon(achievement.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-300 text-sm">
                      {achievement.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {achievement.description}
                    </p>
                    {achievement.earnedAt && (
                      <p className="text-xs text-orange-400 mt-1">
                        Earned {new Date(achievement.earnedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* In Progress Achievements */}
        {showAll && inProgressAchievements.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-3">In Progress</h4>
            <div className="space-y-3">
              {inProgressAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg opacity-70"
                >
                  <div className={`p-2 rounded-lg border ${getAchievementColor(achievement.type)} opacity-50`}>
                    {getAchievementIcon(achievement.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-400 text-sm">
                      {achievement.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {achievement.description}
                    </p>
                    {achievement.progress !== undefined && achievement.total && (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.total}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div
                            className="bg-orange-400 h-1.5 rounded-full transition-all"
                            style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {earnedAchievements.length === 0 && inProgressAchievements.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            Complete modules and collaborate with your team to earn achievements!
          </p>
        )}
      </CardContent>
    </Card>
  );
});

AchievementBadge.displayName = "AchievementBadge";
export default AchievementBadge;