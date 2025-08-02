import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Award, Star, Users, Heart, Lightbulb, Trophy, Plus, Compass, Target, Brain, Zap, Shield, Sparkles, TrendingUp, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface PeerRecognition {
  id: string;
  fromUserId: string;
  toUserId: string;
  moduleId: string | null;
  teamId: string | null;
  type: string;
  category: string;
  message: string | null;
  createdAt: string;
  giver: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
    leadershipProfile?: {
      profileType: string;
      primaryDirection: string;
      secondaryDirection: string;
    };
  };
  receiver: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
    leadershipProfile?: {
      profileType: string;
      primaryDirection: string;
      secondaryDirection: string;
    };
  };
}

interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: string;
  joinedAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
    leadershipProfile?: {
      profileType: string;
      primaryDirection: string;
      secondaryDirection: string;
    };
  };
}

interface RecognitionAchievement {
  id: string;
  userId: string;
  type: string;
  category: string;
  level: number;
  threshold: number;
  unlockedAt: string;
  metadata?: Record<string, any>;
}

interface PeerRecognitionProps {
  teamId?: string;
  moduleId?: string;
}

// Leadership profile-based recognition categories
const recognitionCategories = {
  north: {
    name: "North - Vision & Goals",
    color: "from-red-500 to-orange-500",
    textColor: "text-red-300",
    borderColor: "border-red-500/30",
    types: [
      { value: "goal_achiever", label: "Goal Achiever", icon: Target, description: "Consistently hits targets and drives results" },
      { value: "visionary", label: "Visionary", icon: Compass, description: "Provides clear direction and inspires action" },
      { value: "strategic_thinker", label: "Strategic Thinker", icon: Brain, description: "Thinks big picture and long-term" },
      { value: "performance_driver", label: "Performance Driver", icon: TrendingUp, description: "Motivates team to exceed expectations" }
    ]
  },
  east: {
    name: "East - Structure & Analysis", 
    color: "from-blue-500 to-cyan-500",
    textColor: "text-blue-300",
    borderColor: "border-blue-500/30",
    types: [
      { value: "process_optimizer", label: "Process Optimizer", icon: Zap, description: "Improves workflows and efficiency" },
      { value: "quality_guardian", label: "Quality Guardian", icon: Shield, description: "Ensures high standards and accuracy" },
      { value: "data_analyzer", label: "Data Analyzer", icon: Brain, description: "Makes evidence-based decisions" },
      { value: "systems_builder", label: "Systems Builder", icon: Target, description: "Creates structure and organization" }
    ]
  },
  south: {
    name: "South - People & Relationships",
    color: "from-green-500 to-emerald-500", 
    textColor: "text-green-300",
    borderColor: "border-green-500/30",
    types: [
      { value: "team_harmonizer", label: "Team Harmonizer", icon: Heart, description: "Builds bridges and resolves conflicts" },
      { value: "mentor", label: "Mentor", icon: Users, description: "Guides and develops others" },
      { value: "culture_builder", label: "Culture Builder", icon: Star, description: "Creates positive team environment" },
      { value: "inclusive_leader", label: "Inclusive Leader", icon: Award, description: "Ensures everyone feels valued" }
    ]
  },
  west: {
    name: "West - Innovation & Creativity",
    color: "from-purple-500 to-pink-500",
    textColor: "text-purple-300", 
    borderColor: "border-purple-500/30",
    types: [
      { value: "innovator", label: "Innovator", icon: Lightbulb, description: "Brings fresh ideas and creative solutions" },
      { value: "change_catalyst", label: "Change Catalyst", icon: Sparkles, description: "Drives transformation and adaptation" },
      { value: "creative_problem_solver", label: "Creative Problem Solver", icon: Brain, description: "Finds unique solutions to challenges" },
      { value: "future_thinker", label: "Future Thinker", icon: Compass, description: "Anticipates trends and opportunities" }
    ]
  }
};

// Achievement levels and badges
const achievementLevels = {
  1: { name: "Rising Star", icon: Star, threshold: 1 },
  2: { name: "Team Player", icon: Users, threshold: 3 },
  3: { name: "Excellence", icon: Award, threshold: 5 },
  4: { name: "Master", icon: Trophy, threshold: 10 },
  5: { name: "Legend", icon: Sparkles, threshold: 20 }
};

const achievementCategories = [
  { key: "recognition_received", name: "Recognition Received", description: "Total recognitions received from teammates" },
  { key: "recognition_given", name: "Recognition Giver", description: "Actively recognizes team members" },
  { key: "leadership_diversity", name: "Leadership Diversity", description: "Recognized across different leadership styles" },
  { key: "team_impact", name: "Team Impact", description: "Significant positive impact on team dynamics" }
];

export default function PeerRecognition({ teamId, moduleId }: PeerRecognitionProps) {
  const queryClient = useQueryClient();
  const [showNewRecognition, setShowNewRecognition] = useState(false);
  const [newRecognition, setNewRecognition] = useState({
    toUserId: "",
    type: "",
    category: "",
    message: "",
  });
  const [activeTab, setActiveTab] = useState("recognitions");
  const [selectedCategory, setSelectedCategory] = useState<string>("north");

  const { data: recognitions = [], isLoading } = useQuery<PeerRecognition[]>({
    queryKey: ["/api/peer-recognition/team", teamId],
    enabled: !!teamId,
  });

  const { data: teamMembers = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/teams", teamId, "members"],
    enabled: !!teamId,
  });

  const { data: recognitionAchievements = [] } = useQuery<RecognitionAchievement[]>({
    queryKey: ["/api/recognition-achievements/team", teamId],
    enabled: !!teamId,
  });

  const { data: teamLeadershipProfiles = [] } = useQuery<any[]>({
    queryKey: ["/api/teams", teamId, "leadership-profiles"],
    enabled: !!teamId,
  });

  const createRecognitionMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/peer-recognition", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/peer-recognition/team", teamId] });
      queryClient.invalidateQueries({ queryKey: ["/api/recognition-achievements/team", teamId] });
      setNewRecognition({ toUserId: "", type: "", category: "", message: "" });
      setShowNewRecognition(false);
    },
  });

  const handleCreateRecognition = () => {
    if (newRecognition.toUserId && newRecognition.type && newRecognition.category) {
      createRecognitionMutation.mutate({
        ...newRecognition,
        teamId,
        moduleId,
      });
    }
  };

  const getProfileBadgeColor = (profileType: string) => {
    const colors = {
      'N/E': 'bg-red-500/20 text-red-300 border-red-500/30',
      'E/N': 'bg-orange-500/20 text-orange-300 border-orange-500/30', 
      'N/W': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'W/N': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      'E/S': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'S/E': 'bg-teal-500/20 text-teal-300 border-teal-500/30',
      'S/W': 'bg-green-500/20 text-green-300 border-green-500/30',
      'W/S': 'bg-lime-500/20 text-lime-300 border-lime-500/30'
    };
    return colors[profileType as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  const getUserAchievements = (userId: string) => {
    return recognitionAchievements.filter(achievement => achievement.userId === userId);
  };

  const getRecognitionStats = () => {
    const stats = {
      totalRecognitionsGiven: 0,
      totalRecognitionsReceived: 0,
      categoryBreakdown: {} as Record<string, number>,
      topRecognizers: [] as Array<{ userId: string, count: number, user: any }>,
      topRecognized: [] as Array<{ userId: string, count: number, user: any }>
    };

    recognitions.forEach(recognition => {
      stats.totalRecognitionsGiven++;
      stats.totalRecognitionsReceived++;
      
      const category = recognition.category || 'general';
      stats.categoryBreakdown[category] = (stats.categoryBreakdown[category] || 0) + 1;
    });

    return stats;
  };

  const getTypeConfig = (type: string, category: string) => {
    const categoryData = recognitionCategories[category as keyof typeof recognitionCategories];
    if (!categoryData) return null;
    return categoryData.types.find(t => t.value === type) || categoryData.types[0];
  };

  const getCategoryConfig = (category: string) => {
    return recognitionCategories[category as keyof typeof recognitionCategories];
  };

  if (isLoading) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-700 rounded w-1/3"></div>
            <div className="h-20 bg-gray-700 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const recognitionStats = getRecognitionStats();

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-orange-400 flex items-center gap-2">
            <Award className="h-5 w-5" />
            Peer Recognition & Achievements
            {teamLeadershipProfiles.length > 0 && (
              <Badge variant="outline" className="ml-2 text-xs">
                {teamLeadershipProfiles.length} profiles
              </Badge>
            )}
          </CardTitle>
          {teamId && (
            <Button
              onClick={() => setShowNewRecognition(!showNewRecognition)}
              size="sm"
              className="themed-btn"
            >
              <Plus className="h-4 w-4 mr-1" />
              Give Recognition
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* New Recognition Form */}
        {showNewRecognition && (
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-200">Give Leadership Recognition</h3>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                <Sparkles className="h-3 w-3 mr-1" />
                STAR Compass Based
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Recognize team member:</label>
                <Select
                  value={newRecognition.toUserId}
                  onValueChange={(value) => setNewRecognition(prev => ({ ...prev, toUserId: value }))}
                >
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {teamMembers.map((member) => (
                      <SelectItem key={member.user.id} value={member.user.id}>
                        <div className="flex items-center gap-2">
                          <span>{member.user.firstName} {member.user.lastName}</span>
                          {member.user.leadershipProfile && (
                            <Badge className={`text-xs ${getProfileBadgeColor(member.user.leadershipProfile.profileType)}`}>
                              {member.user.leadershipProfile.profileType}
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Leadership Category:</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(recognitionCategories).map(([key, category]) => (
                    <button
                      key={key}
                      onClick={() => setNewRecognition(prev => ({ ...prev, category: key, type: "" }))}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        newRecognition.category === key
                          ? `${category.borderColor} bg-gradient-to-r ${category.color} bg-opacity-10`
                          : "border-gray-600 hover:border-gray-500 bg-gray-700/30"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Compass className={`h-4 w-4 ${category.textColor}`} />
                        <span className="font-medium text-gray-200 text-sm">{category.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {newRecognition.category && (
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Recognition type:</label>
                  <div className="grid grid-cols-1 gap-2">
                    {recognitionCategories[newRecognition.category as keyof typeof recognitionCategories]?.types.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setNewRecognition(prev => ({ ...prev, type: type.value }))}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          newRecognition.type === type.value
                            ? "border-orange-400 bg-orange-400/10"
                            : "border-gray-600 hover:border-gray-500 bg-gray-700/30"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <type.icon className="h-4 w-4 text-orange-400" />
                          <span className="font-medium text-gray-200">{type.label}</span>
                        </div>
                        <p className="text-xs text-gray-400">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm text-gray-400 mb-2">Message (optional):</label>
                <Textarea
                  placeholder="Share specific examples of how they demonstrated this leadership quality..."
                  value={newRecognition.message}
                  onChange={(e) => setNewRecognition(prev => ({ ...prev, message: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-gray-300 min-h-[80px]"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCreateRecognition}
                  disabled={createRecognitionMutation.isPending || !newRecognition.toUserId || !newRecognition.type || !newRecognition.category}
                  size="sm"
                  className="themed-btn"
                >
                  <Award className="h-4 w-4 mr-1" />
                  {createRecognitionMutation.isPending ? "Sending..." : "Give Recognition"}
                </Button>
                <Button
                  onClick={() => setShowNewRecognition(false)}
                  variant="outline"
                  size="sm"
                  className="text-gray-300 border-gray-600"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 bg-gray-800">
            <TabsTrigger value="recognitions" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Recognition Wall
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Team Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recognitions" className="space-y-4">
            {recognitions.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Award className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No recognitions yet. Be the first to appreciate your teammates!</p>
              </div>
            ) : (
              recognitions.map((recognition) => {
                const typeConfig = getTypeConfig(recognition.type, recognition.category || 'north');
                const categoryConfig = getCategoryConfig(recognition.category || 'north');
                const TypeIcon = typeConfig?.icon || Award;

                return (
                  <div
                    key={recognition.id}
                    className={`bg-gradient-to-r from-gray-700/30 to-gray-700/10 rounded-lg p-4 border ${categoryConfig?.borderColor || 'border-gray-600/50'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 bg-gradient-to-br ${categoryConfig?.color || 'from-orange-400 to-yellow-400'} rounded-full flex items-center justify-center`}>
                          <TypeIcon className="h-5 w-5 text-gray-900" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge className={`text-xs px-2 py-1 border ${categoryConfig?.textColor || 'text-orange-300'} bg-gray-800/50 ${categoryConfig?.borderColor || 'border-gray-600'}`}>
                            {typeConfig?.label || recognition.type}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {categoryConfig?.name.split(' - ')[0] || 'Leadership'}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(recognition.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
                            {recognition.giver.profileImageUrl ? (
                              <img
                                src={recognition.giver.profileImageUrl}
                                alt={`${recognition.giver.firstName} ${recognition.giver.lastName}`}
                                className="w-6 h-6 rounded-full object-cover"
                              />
                            ) : (
                              <span className="text-xs font-bold text-gray-900">
                                {recognition.giver.firstName?.[0]}
                              </span>
                            )}
                          </div>
                          <span className="text-sm text-gray-300">
                            <strong>{recognition.giver.firstName} {recognition.giver.lastName}</strong>
                            {recognition.giver.leadershipProfile && (
                              <Badge className={`ml-1 text-xs ${getProfileBadgeColor(recognition.giver.leadershipProfile.profileType)}`}>
                                {recognition.giver.leadershipProfile.profileType}
                              </Badge>
                            )}
                            {" "}recognized{" "}
                            <strong>{recognition.receiver.firstName} {recognition.receiver.lastName}</strong>
                            {recognition.receiver.leadershipProfile && (
                              <Badge className={`ml-1 text-xs ${getProfileBadgeColor(recognition.receiver.leadershipProfile.profileType)}`}>
                                {recognition.receiver.leadershipProfile.profileType}
                              </Badge>
                            )}
                          </span>
                        </div>
                        
                        {recognition.message && (
                          <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-600/30">
                            <p className="text-sm text-gray-300 italic">"{recognition.message}"</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <div className="grid gap-4">
              {achievementCategories.map((category) => {
                const userAchievements = recognitionAchievements.filter(a => a.category === category.key);
                const topAchievers = userAchievements
                  .reduce((acc: any[], achievement) => {
                    const existing = acc.find(a => a.userId === achievement.userId);
                    if (existing) {
                      existing.level = Math.max(existing.level, achievement.level);
                    } else {
                      acc.push({ userId: achievement.userId, level: achievement.level });
                    }
                    return acc;
                  }, [])
                  .sort((a, b) => b.level - a.level)
                  .slice(0, 3);

                return (
                  <Card key={category.key} className="bg-gray-700/30 border-gray-600/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-gray-300 flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-yellow-400" />
                        {category.name}
                      </CardTitle>
                      <p className="text-xs text-gray-400">{category.description}</p>
                    </CardHeader>
                    <CardContent>
                      {topAchievers.length > 0 ? (
                        <div className="space-y-2">
                          {topAchievers.map((achiever, index) => {
                            const member = teamMembers.find(m => m.user.id === achiever.userId);
                            if (!member) return null;
                            const levelInfo = achievementLevels[achiever.level as keyof typeof achievementLevels];
                            const LevelIcon = levelInfo?.icon || Star;
                            
                            return member ? (
                              <div key={achiever.userId} className="flex items-center gap-3 p-2 bg-gray-800/30 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <span className={`text-sm font-bold ${
                                    index === 0 ? 'text-yellow-400' : 
                                    index === 1 ? 'text-gray-300' : 'text-yellow-600'
                                  }`}>
                                    #{index + 1}
                                  </span>
                                  <LevelIcon className={`h-4 w-4 ${
                                    index === 0 ? 'text-yellow-400' : 
                                    index === 1 ? 'text-gray-300' : 'text-yellow-600'
                                  }`} />
                                </div>
                                <span className="text-sm text-gray-300">
                                  {member?.user.firstName} {member?.user.lastName}
                                </span>
                                <Badge className="text-xs bg-purple-500/20 text-purple-300">
                                  {levelInfo?.name || `Level ${achiever.level}`}
                                </Badge>
                              </div>
                            ) : null;
                          })}
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500 text-center py-2">No achievements yet</p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4">
              {/* Leadership Style Recognition Patterns */}
              <Card className="bg-purple-900/30 border-purple-700/50">
                <CardHeader>
                  <CardTitle className="text-purple-300 flex items-center gap-2">
                    <Compass className="h-5 w-5" />
                    Leadership Recognition Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(recognitionCategories).map(([key, category]) => {
                      const categoryRecognitions = recognitions.filter(r => r.category === key);
                      const percentage = recognitions.length > 0 
                        ? (categoryRecognitions.length / recognitions.length) * 100 
                        : 0;
                      
                      return (
                        <div key={key} className="text-center space-y-2">
                          <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                            <Compass className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <p className={`font-bold text-lg ${category.textColor}`}>
                              {categoryRecognitions.length}
                            </p>
                            <p className="text-xs text-gray-400">{category.name.split(' - ')[0]}</p>
                            <Progress 
                              value={percentage} 
                              className="h-2 mt-1"
                            />
                            <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(0)}%</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recognition Frequency */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-blue-900/30 border-blue-700/50">
                  <CardHeader>
                    <CardTitle className="text-blue-300 flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Recognition Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Total Given</span>
                        <span className="font-bold text-blue-300">{recognitions.length}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">This Week</span>
                        <span className="font-bold text-blue-300">
                          {recognitions.filter(r => 
                            new Date(r.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                          ).length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Active Members</span>
                        <span className="font-bold text-blue-300">
                          {new Set(recognitions.map(r => r.fromUserId)).size}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-green-900/30 border-green-700/50">
                  <CardHeader>
                    <CardTitle className="text-green-300 flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Team Participation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Recognition Rate</span>
                        <span className="font-bold text-green-300">
                          {teamMembers.length > 0 
                            ? Math.round((new Set(recognitions.map(r => r.fromUserId)).size / teamMembers.length) * 100)
                            : 0}%
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Avg per Member</span>
                        <span className="font-bold text-green-300">
                          {teamMembers.length > 0 
                            ? (recognitions.length / teamMembers.length).toFixed(1)
                            : 0}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Leadership Diversity</span>
                        <span className="font-bold text-green-300">
                          {new Set(teamLeadershipProfiles.map((p: any) => p.primaryDirection)).size}/4
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

      </CardContent>
    </Card>
  );
}