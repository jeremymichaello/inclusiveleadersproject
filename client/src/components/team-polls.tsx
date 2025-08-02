import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { BarChart3, Plus, Vote, Clock, CheckCircle, Compass, TrendingUp, Users, Brain, Target, Heart, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface Poll {
  id: string;
  moduleId: string;
  teamId: string | null;
  userId: string;
  question: string;
  options: string[];
  allowMultiple: boolean;
  expiresAt: string | null;
  createdAt: string;
  pollType?: string;
  decisionContext?: string;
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
  votes: PollVote[];
}

interface PollVote {
  id: string;
  pollId: string;
  userId: string;
  optionIndex: number;
  createdAt: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    leadershipProfile?: {
      profileType: string;
      primaryDirection: string;
      secondaryDirection: string;
    };
  };
}

interface TeamPollsProps {
  moduleId: string;
  teamId?: string;
}

const pollTypes = [
  { value: "general", label: "General Vote", icon: Vote, description: "Standard team decision" },
  { value: "strategic", label: "Strategic Decision", icon: Target, description: "Long-term planning choice" },
  { value: "creative", label: "Creative Direction", icon: Lightbulb, description: "Innovation and ideas" },
  { value: "process", label: "Process Decision", icon: Users, description: "Team workflow choice" },
  { value: "prioritization", label: "Prioritization", icon: TrendingUp, description: "Ranking and ordering" }
];

const decisionInsights = {
  north: { tendency: "Goal-focused choices", strength: "Strategic thinking", consideration: "May prioritize results over process" },
  east: { tendency: "Data-driven decisions", strength: "Analytical approach", consideration: "May need time for thorough analysis" },
  south: { tendency: "People-centered choices", strength: "Inclusive perspective", consideration: "May prioritize consensus over speed" },
  west: { tendency: "Innovation-oriented", strength: "Creative solutions", consideration: "May prefer flexible options" }
};

export default function TeamPolls({ moduleId, teamId }: TeamPollsProps) {
  const queryClient = useQueryClient();
  const [showNewPoll, setShowNewPoll] = useState(false);
  const [newPoll, setNewPoll] = useState({
    question: "",
    options: ["", ""],
    allowMultiple: false,
    expiresAt: "",
    pollType: "general",
    decisionContext: ""
  });
  const [selectedPollAnalytics, setSelectedPollAnalytics] = useState<string | null>(null);

  const { data: polls = [], isLoading } = useQuery<Poll[]>({
    queryKey: ["/api/polls/module", moduleId, teamId],
  });

  const { data: teamProfiles = [] } = useQuery<any[]>({
    queryKey: ["/api/teams", teamId, "leadership-profiles"],
    enabled: !!teamId,
  });

  const { data: currentUser } = useQuery({
    queryKey: ["/api/auth/user"],
  });

  const createPollMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/polls", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/polls/module", moduleId] });
      setNewPoll({ question: "", options: ["", ""], allowMultiple: false, expiresAt: "" });
      setShowNewPoll(false);
    },
  });

  const voteOnPollMutation = useMutation({
    mutationFn: ({ pollId, optionIndex }: { pollId: string; optionIndex: number }) =>
      apiRequest("POST", `/api/polls/${pollId}/vote`, { optionIndex }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/polls/module", moduleId] });
    },
  });

  const handleCreatePoll = () => {
    const validOptions = newPoll.options.filter(option => option.trim() !== "");
    if (newPoll.question.trim() && validOptions.length >= 2) {
      createPollMutation.mutate({
        ...newPoll,
        options: validOptions,
        moduleId,
        teamId,
        expiresAt: newPoll.expiresAt || null,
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

  const getVotingInsights = (poll: Poll) => {
    if (!poll.votes.length) return null;
    
    const profileVotes: Record<string, { votes: number; choices: number[] }> = {};
    
    poll.votes.forEach(vote => {
      if (vote.user?.leadershipProfile) {
        const direction = vote.user.leadershipProfile.primaryDirection;
        if (!profileVotes[direction]) {
          profileVotes[direction] = { votes: 0, choices: [] };
        }
        profileVotes[direction].votes += 1;
        profileVotes[direction].choices.push(vote.optionIndex);
      }
    });
    
    return Object.entries(profileVotes).map(([direction, data]) => ({
      direction,
      votes: data.votes,
      choices: data.choices,
      insight: decisionInsights[direction as keyof typeof decisionInsights]
    }));
  };

  const getDecisionRecommendation = (poll: Poll) => {
    const insights = getVotingInsights(poll);
    if (!insights || insights.length === 0) return null;
    
    const totalVotes = poll.votes.length;
    const results = getPollResults(poll);
    const topChoice = results.reduce((max, curr) => curr.count > max.count ? curr : max, results[0]);
    
    const majorityThreshold = totalVotes * 0.6;
    const consensusAchieved = topChoice.count >= majorityThreshold;
    
    return {
      consensusAchieved,
      topChoice,
      profileDiversity: insights.length,
      recommendation: consensusAchieved 
        ? "Strong consensus reached - good alignment across leadership styles" 
        : "Consider further discussion to address different perspectives"
    };
  };

  const handleAddOption = () => {
    setNewPoll(prev => ({
      ...prev,
      options: [...prev.options, ""]
    }));
  };

  const handleRemoveOption = (index: number) => {
    if (newPoll.options.length > 2) {
      setNewPoll(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    setNewPoll(prev => ({
      ...prev,
      options: prev.options.map((option, i) => i === index ? value : option)
    }));
  };

  const getPollResults = (poll: Poll) => {
    const totalVotes = poll.votes.length;
    const optionCounts = poll.options.map((_, index) => 
      poll.votes.filter(vote => vote.optionIndex === index).length
    );
    
    return poll.options.map((option, index) => ({
      option,
      count: optionCounts[index],
      percentage: totalVotes > 0 ? (optionCounts[index] / totalVotes) * 100 : 0,
    }));
  };

  const hasUserVoted = (poll: Poll, userId?: string) => {
    if (!userId) return false;
    return poll.votes.some(vote => vote.userId === userId);
  };

  const getUserVote = (poll: Poll, userId?: string) => {
    if (!userId) return null;
    return poll.votes.find(vote => vote.userId === userId);
  };

  const isPollExpired = (poll: Poll) => {
    if (!poll.expiresAt) return false;
    return new Date(poll.expiresAt) < new Date();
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

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-orange-400 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Team Polls & Decision Analytics
            {teamProfiles.length > 0 && (
              <Badge variant="outline" className="ml-2 text-xs">
                {teamProfiles.length} profiles tracked
              </Badge>
            )}
          </CardTitle>
          <Button
            onClick={() => setShowNewPoll(!showNewPoll)}
            size="sm"
            className="themed-btn"
          >
            <Plus className="h-4 w-4 mr-1" />
            New Poll
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* New Poll Form */}
        {showNewPoll && (
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-200">Create Decision Poll</h3>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                <Brain className="h-3 w-3 mr-1" />
                Smart Analytics
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Poll Type:</label>
                <Select 
                  value={newPoll.pollType} 
                  onValueChange={(value) => setNewPoll(prev => ({ ...prev, pollType: value }))}
                >
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue placeholder="Select poll type..." />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {pollTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            <div>
                              <p className="font-medium">{type.label}</p>
                              <p className="text-xs text-gray-400">{type.description}</p>
                            </div>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
              
              <Input
                placeholder="What would you like to ask your team?"
                value={newPoll.question}
                onChange={(e) => setNewPoll(prev => ({ ...prev, question: e.target.value }))}
                className="bg-gray-700 border-gray-600 text-gray-300"
              />
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Decision Context (optional):</label>
                <Textarea
                  placeholder="Provide context about this decision..."
                  value={newPoll.decisionContext}
                  onChange={(e) => setNewPoll(prev => ({ ...prev, decisionContext: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-gray-300"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">Options:</label>
                {newPoll.options.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder={`Option ${index + 1}`}
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      className="bg-gray-700 border-gray-600 text-gray-300"
                    />
                    {newPoll.options.length > 2 && (
                      <Button
                        onClick={() => handleRemoveOption(index)}
                        variant="outline"
                        size="sm"
                        className="text-red-400 border-red-500/30 hover:bg-red-500/10"
                      >
                        ✕
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  onClick={handleAddOption}
                  variant="outline"
                  size="sm"
                  className="text-gray-300 border-gray-600"
                >
                  Add Option
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm text-gray-400">
                  <input
                    type="checkbox"
                    checked={newPoll.allowMultiple}
                    onChange={(e) => setNewPoll(prev => ({ ...prev, allowMultiple: e.target.checked }))}
                    className="rounded border-gray-600 bg-gray-700"
                  />
                  Allow multiple choices
                </label>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Expires at (optional):</label>
                <input
                  type="datetime-local"
                  value={newPoll.expiresAt}
                  onChange={(e) => setNewPoll(prev => ({ ...prev, expiresAt: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCreatePoll}
                  disabled={createPollMutation.isPending}
                  size="sm"
                  className="themed-btn"
                >
                  <Vote className="h-4 w-4 mr-1" />
                  {createPollMutation.isPending ? "Creating..." : "Create Poll"}
                </Button>
                <Button
                  onClick={() => {
                    setShowNewPoll(false);
                    setNewPoll({ question: "", options: ["", ""], allowMultiple: false, expiresAt: "", pollType: "general", decisionContext: "" });
                  }}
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

        {/* Polls List */}
        <div className="space-y-4">
          {polls.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No polls yet. Create one to gather team input!</p>
            </div>
          ) : (
            polls.map((poll) => {
              const results = getPollResults(poll);
              const totalVotes = poll.votes.length;
              const expired = isPollExpired(poll);
              const voted = hasUserVoted(poll, currentUser?.id);
              const userVote = getUserVote(poll, currentUser?.id);
              const votingInsights = getVotingInsights(poll);
              const recommendation = getDecisionRecommendation(poll);

              return (
                <div
                  key={poll.id}
                  className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 relative">
                      {poll.user.profileImageUrl ? (
                        <img
                          src={poll.user.profileImageUrl}
                          alt={`${poll.user.firstName} ${poll.user.lastName}`}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-bold text-gray-900">
                          {poll.user.firstName?.[0]}{poll.user.lastName?.[0]}
                        </span>
                      )}
                      {poll.user.leadershipProfile && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center border border-gray-600">
                          <Compass className="h-2 w-2 text-orange-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {poll.pollType && (
                          <Badge className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 border-purple-500/30">
                            {pollTypes.find(t => t.value === poll.pollType)?.label || poll.pollType}
                          </Badge>
                        )}
                        {poll.user.leadershipProfile && (
                          <Badge className={`text-xs px-2 py-1 border ${getProfileBadgeColor(poll.user.leadershipProfile.profileType)}`}>
                            {poll.user.leadershipProfile.profileType}
                          </Badge>
                        )}
                        <span className="text-sm text-gray-400">
                          by {poll.user.firstName} {poll.user.lastName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(poll.createdAt), { addSuffix: true })}
                        </span>
                        {expired && (
                          <span className="text-xs text-red-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Expired
                          </span>
                        )}
                        {voted && (
                          <span className="text-xs text-green-400 flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Voted
                          </span>
                        )}
                      </div>
                      
                      <h4 className="font-medium text-gray-200 mb-2">{poll.question}</h4>
                      
                      {poll.decisionContext && (
                        <div className="mb-3 p-2 bg-blue-900/20 rounded border border-blue-500/30">
                          <p className="text-sm text-blue-200">{poll.decisionContext}</p>
                        </div>
                      )}

                      <Tabs defaultValue="results" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 bg-gray-800 mb-3">
                          <TabsTrigger value="results" className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3" />
                            Results
                          </TabsTrigger>
                          <TabsTrigger value="insights" className="flex items-center gap-1" disabled={!votingInsights || votingInsights.length === 0}>
                            <Brain className="h-3 w-3" />
                            Insights
                          </TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="results" className="space-y-2">
                          {results.map((result, index) => (
                            <div key={index} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-300">{result.option}</span>
                                <span className="text-xs text-gray-400">
                                  {result.count} vote{result.count !== 1 ? 's' : ''} ({result.percentage.toFixed(0)}%)
                                </span>
                              </div>
                              
                              {voted || expired ? (
                                <div className="relative">
                                  <Progress value={result.percentage} className="h-2" />
                                  {userVote && userVote.optionIndex === index && (
                                    <div className="absolute right-2 -top-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                      <CheckCircle className="h-2 w-2 text-white" />
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <button
                                  onClick={() => voteOnPollMutation.mutate({ pollId: poll.id, optionIndex: index })}
                                  className="w-full text-left p-2 rounded border border-gray-600 hover:border-orange-400 hover:bg-orange-400/10 transition-colors"
                                  disabled={voteOnPollMutation.isPending}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-300">{result.option}</span>
                                    <Vote className="h-4 w-4 text-gray-400" />
                                  </div>
                                </button>
                              )}
                            </div>
                          ))}
                        </TabsContent>
                        
                        <TabsContent value="insights" className="space-y-3">
                          {votingInsights && votingInsights.length > 0 ? (
                            <div className="space-y-3">
                              <div className="text-sm text-gray-400 mb-3">Voting patterns by leadership style:</div>
                              {votingInsights.map((insight) => (
                                <div key={insight.direction} className="bg-gray-800/50 rounded-lg p-3 border border-gray-600/30">
                                  <div className="flex items-center justify-between mb-2">
                                    <Badge className={`text-xs capitalize ${getProfileBadgeColor(insight.direction)}`}>
                                      {insight.direction} Leaders
                                    </Badge>
                                    <span className="text-xs text-gray-400">{insight.votes} votes</span>
                                  </div>
                                  <p className="text-sm text-gray-300 mb-1">{insight.insight.tendency}</p>
                                  <p className="text-xs text-gray-400">{insight.insight.consideration}</p>
                                </div>
                              ))}
                              
                              {recommendation && (
                                <div className={`p-3 rounded-lg border ${
                                  recommendation.consensusAchieved 
                                    ? 'bg-green-900/20 border-green-500/30' 
                                    : 'bg-yellow-900/20 border-yellow-500/30'
                                }`}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <TrendingUp className="h-4 w-4 text-gray-300" />
                                    <span className="font-medium text-gray-200">Decision Insight</span>
                                  </div>
                                  <p className={`text-sm ${
                                    recommendation.consensusAchieved ? 'text-green-300' : 'text-yellow-300'
                                  }`}>
                                    {recommendation.recommendation}
                                  </p>
                                  <div className="text-xs text-gray-400 mt-1">
                                    Top choice: "{recommendation.topChoice.option}" ({recommendation.topChoice.percentage.toFixed(0)}%)
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="text-center py-4 text-gray-400">
                              <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
                              <p className="text-sm">No insights available yet</p>
                              <p className="text-xs">Leadership profiles needed for analysis</p>
                            </div>
                          )}
                        </TabsContent>
                      </Tabs>

                      <div className="mt-3 text-xs text-gray-500">
                        {totalVotes} total vote{totalVotes !== 1 ? 's' : ''}
                        {poll.expiresAt && !expired && (
                          <>
                            {" • "}Expires {formatDistanceToNow(new Date(poll.expiresAt), { addSuffix: true })}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}