import { memo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Award, 
  Trophy,
  Star,
  Users,
  MessageSquare,
  Heart,
  Lightbulb,
  Shield,
  Target,
  Zap,
  Lock,
  Check,
  Gift,
  Crown,
  BookOpen,
  Brain,
  Sparkles,
  Filter
} from "lucide-react";

interface BadgeDefinition {
  id: string;
  type: string;
  title: string;
  description: string;
  icon: string;
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  category: "progress" | "collaboration" | "leadership" | "engagement" | "special";
  points: number;
  criteria: {
    requirement: string;
    threshold: number;
    metric: string;
  };
}

interface UserBadge {
  badgeId: string;
  earnedAt?: string;
  progress: number;
  isUnlocked: boolean;
  badge: BadgeDefinition;
}

interface BadgeShowcaseProps {
  className?: string;
}

const BadgeShowcase = memo(({ className = "" }: BadgeShowcaseProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedRarity, setSelectedRarity] = useState<string>("all");

  const { data: userBadges = [] } = useQuery<UserBadge[]>({
    queryKey: ["/api/gamification/badges"],
    retry: false,
  });

  // Mock badge data with all 8 badge types
  const mockBadges: UserBadge[] = userBadges.length > 0 ? userBadges : [
    {
      badgeId: "first_module_completed",
      earnedAt: new Date(Date.now() - 604800000).toISOString(),
      progress: 100,
      isUnlocked: true,
      badge: {
        id: "first_module_completed",
        type: "first_module_completed",
        title: "First Steps",
        description: "Completed your very first learning module",
        icon: "BookOpen",
        rarity: "common",
        category: "progress",
        points: 50,
        criteria: {
          requirement: "Complete 1 module",
          threshold: 1,
          metric: "modules_completed"
        }
      }
    },
    {
      badgeId: "team_collaborator",
      earnedAt: new Date(Date.now() - 432000000).toISOString(),
      progress: 100,
      isUnlocked: true,
      badge: {
        id: "team_collaborator",
        type: "team_collaborator",
        title: "Team Player",
        description: "Actively participated in 10 team activities",
        icon: "Users",
        rarity: "uncommon",
        category: "collaboration",
        points: 150,
        criteria: {
          requirement: "Participate in 10 team activities",
          threshold: 10,
          metric: "team_activities"
        }
      }
    },
    {
      badgeId: "helpful_peer",
      earnedAt: new Date(Date.now() - 259200000).toISOString(),
      progress: 100,
      isUnlocked: true,
      badge: {
        id: "helpful_peer",
        type: "helpful_peer",
        title: "Helping Hand",
        description: "Provided meaningful help to 5 team members",
        icon: "Heart",
        rarity: "uncommon",
        category: "collaboration",
        points: 100,
        criteria: {
          requirement: "Help 5 team members",
          threshold: 5,
          metric: "peer_helps"
        }
      }
    },
    {
      badgeId: "discussion_starter",
      earnedAt: new Date(Date.now() - 86400000).toISOString(),
      progress: 100,
      isUnlocked: true,
      badge: {
        id: "discussion_starter",
        type: "discussion_starter",
        title: "Conversation Catalyst",
        description: "Initiated 5 meaningful team discussions",
        icon: "MessageSquare",
        rarity: "rare",
        category: "engagement",
        points: 200,
        criteria: {
          requirement: "Start 5 discussions",
          threshold: 5,
          metric: "discussions_started"
        }
      }
    },
    {
      badgeId: "reflection_master",
      progress: 60,
      isUnlocked: false,
      badge: {
        id: "reflection_master",
        type: "reflection_master",
        title: "Deep Thinker",
        description: "Complete 10 thorough reflection exercises",
        icon: "Brain",
        rarity: "rare",
        category: "progress",
        points: 250,
        criteria: {
          requirement: "Complete 10 reflections",
          threshold: 10,
          metric: "reflections_completed"
        }
      }
    },
    {
      badgeId: "culture_bridge_builder",
      progress: 30,
      isUnlocked: false,
      badge: {
        id: "culture_bridge_builder",
        type: "culture_bridge_builder",
        title: "Bridge Builder",
        description: "Successfully navigate 3 cross-cultural challenges",
        icon: "Shield",
        rarity: "epic",
        category: "leadership",
        points: 400,
        criteria: {
          requirement: "Navigate 3 cultural challenges",
          threshold: 3,
          metric: "cultural_bridges"
        }
      }
    },
    {
      badgeId: "conflict_resolver",
      progress: 0,
      isUnlocked: false,
      badge: {
        id: "conflict_resolver",
        type: "conflict_resolver",
        title: "Peacemaker",
        description: "Successfully mediate 2 team conflicts",
        icon: "Target",
        rarity: "epic",
        category: "leadership",
        points: 500,
        criteria: {
          requirement: "Mediate 2 conflicts",
          threshold: 2,
          metric: "conflicts_resolved"
        }
      }
    },
    {
      badgeId: "vision_catalyst",
      progress: 10,
      isUnlocked: false,
      badge: {
        id: "vision_catalyst",
        type: "vision_catalyst",
        title: "Visionary Leader",
        description: "Inspire and guide your team to achieve exceptional results",
        icon: "Crown",
        rarity: "legendary",
        category: "leadership",
        points: 1000,
        criteria: {
          requirement: "Lead team to top 10% performance",
          threshold: 1,
          metric: "team_leadership"
        }
      }
    }
  ];

  const getIconComponent = (iconName: string) => {
    const icons = {
      BookOpen: BookOpen,
      Users: Users,
      Heart: Heart,
      MessageSquare: MessageSquare,
      Brain: Brain,
      Shield: Shield,
      Target: Target,
      Crown: Crown,
      Trophy: Trophy,
      Star: Star,
      Award: Award,
      Lightbulb: Lightbulb,
      Zap: Zap
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Award;
    return IconComponent;
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
      case "uncommon":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "rare":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "epic":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "legendary":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "progress":
        return "text-green-400";
      case "collaboration":
        return "text-blue-400";
      case "leadership":
        return "text-purple-400";
      case "engagement":
        return "text-orange-400";
      case "special":
        return "text-yellow-400";
      default:
        return "text-gray-400";
    }
  };

  const filteredBadges = mockBadges.filter(userBadge => {
    const categoryMatch = selectedCategory === "all" || userBadge.badge.category === selectedCategory;
    const rarityMatch = selectedRarity === "all" || userBadge.badge.rarity === selectedRarity;
    return categoryMatch && rarityMatch;
  });

  const unlockedBadges = mockBadges.filter(badge => badge.isUnlocked);
  const totalPoints = unlockedBadges.reduce((sum, badge) => sum + badge.badge.points, 0);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Badge Overview Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/30">
          <CardContent className="p-4 text-center">
            <Award className="h-8 w-8 mx-auto mb-2 text-green-400" />
            <p className="text-2xl font-bold text-green-400">{unlockedBadges.length}</p>
            <p className="text-xs text-green-300">Badges Earned</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/30">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-blue-400" />
            <p className="text-2xl font-bold text-blue-400">{mockBadges.length - unlockedBadges.length}</p>
            <p className="text-xs text-blue-300">In Progress</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-700/30">
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 mx-auto mb-2 text-purple-400" />
            <p className="text-2xl font-bold text-purple-400">{totalPoints}</p>
            <p className="text-xs text-purple-300">Badge Points</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/30">
          <CardContent className="p-4 text-center">
            <Sparkles className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
            <p className="text-2xl font-bold text-yellow-400">
              {Math.round((unlockedBadges.length / mockBadges.length) * 100)}%
            </p>
            <p className="text-xs text-yellow-300">Collection</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-yellow-400 flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Badge Collection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-sm font-medium">Category:</span>
              <div className="flex gap-2">
                {["all", "progress", "collaboration", "leadership", "engagement"].map((category) => (
                  <Button
                    key={category}
                    size="sm"
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={`capitalize ${selectedCategory === category ? 'bg-yellow-600' : 'border-gray-600'}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-sm font-medium">Rarity:</span>
              <div className="flex gap-2">
                {["all", "common", "uncommon", "rare", "epic", "legendary"].map((rarity) => (
                  <Button
                    key={rarity}
                    size="sm"
                    variant={selectedRarity === rarity ? "default" : "outline"}
                    onClick={() => setSelectedRarity(rarity)}
                    className={`capitalize ${selectedRarity === rarity ? 'bg-yellow-600' : 'border-gray-600'}`}
                  >
                    {rarity}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Badge Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBadges.map((userBadge) => {
              const IconComponent = getIconComponent(userBadge.badge.icon);
              
              return (
                <Card 
                  key={userBadge.badgeId} 
                  className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                    userBadge.isUnlocked 
                      ? 'bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border-yellow-700/30' 
                      : 'bg-gray-800/50 border-gray-700'
                  }`}
                >
                  {!userBadge.isUnlocked && (
                    <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center z-10">
                      <Lock className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                  
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-3 rounded-lg ${
                        userBadge.isUnlocked 
                          ? 'bg-yellow-500/20' 
                          : 'bg-gray-700/50'
                      }`}>
                        <IconComponent className={`h-6 w-6 ${
                          userBadge.isUnlocked 
                            ? 'text-yellow-400' 
                            : 'text-gray-500'
                        }`} />
                      </div>
                      {userBadge.isUnlocked && (
                        <div className="flex items-center gap-1 text-green-400">
                          <Check className="h-4 w-4" />
                          <span className="text-xs font-medium">Earned</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-semibold ${userBadge.isUnlocked ? 'text-yellow-400' : 'text-gray-400'}`}>
                          {userBadge.badge.title}
                        </h4>
                        <Badge className={getRarityColor(userBadge.badge.rarity)}>
                          {userBadge.badge.rarity}
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {userBadge.badge.description}
                      </p>

                      <div className="flex items-center justify-between text-xs">
                        <span className={getCategoryColor(userBadge.badge.category)}>
                          {userBadge.badge.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-400" />
                          <span className="text-yellow-400">{userBadge.badge.points} pts</span>
                        </div>
                      </div>

                      {!userBadge.isUnlocked && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-400">Progress</span>
                            <span className="text-xs text-gray-400">{userBadge.progress}%</span>
                          </div>
                          <Progress value={userBadge.progress} className="h-2" />
                          <p className="text-xs text-gray-500 mt-1">
                            {userBadge.badge.criteria.requirement}
                          </p>
                        </div>
                      )}

                      {userBadge.isUnlocked && userBadge.earnedAt && (
                        <div className="mt-3 text-center">
                          <span className="text-xs text-green-300">
                            Earned {new Date(userBadge.earnedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

BadgeShowcase.displayName = "BadgeShowcase";
export default BadgeShowcase;