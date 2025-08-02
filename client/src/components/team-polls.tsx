import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { BarChart3, Plus, Vote, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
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
  user: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
  };
  votes: PollVote[];
}

interface PollVote {
  id: string;
  pollId: string;
  userId: string;
  optionIndex: number;
  createdAt: string;
}

interface TeamPollsProps {
  moduleId: string;
  teamId?: string;
}

export default function TeamPolls({ moduleId, teamId }: TeamPollsProps) {
  const queryClient = useQueryClient();
  const [showNewPoll, setShowNewPoll] = useState(false);
  const [newPoll, setNewPoll] = useState({
    question: "",
    options: ["", ""],
    allowMultiple: false,
    expiresAt: "",
  });

  const { data: polls = [], isLoading } = useQuery<Poll[]>({
    queryKey: ["/api/polls/module", moduleId, teamId],
    queryFn: () => apiRequest("GET", `/api/polls/module/${moduleId}${teamId ? `?teamId=${teamId}` : ""}`),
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
            Team Polls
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
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50">
            <div className="space-y-4">
              <Input
                placeholder="What would you like to ask your team?"
                value={newPoll.question}
                onChange={(e) => setNewPoll(prev => ({ ...prev, question: e.target.value }))}
                className="bg-gray-700 border-gray-600 text-gray-300"
              />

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
                  onClick={() => setShowNewPoll(false)}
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
              const voted = hasUserVoted(poll, "current-user-id"); // TODO: Get actual user ID

              return (
                <div
                  key={poll.id}
                  className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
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
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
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
                      
                      <h4 className="font-medium text-gray-200 mb-3">{poll.question}</h4>

                      <div className="space-y-2">
                        {results.map((result, index) => (
                          <div key={index} className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-300">{result.option}</span>
                              <span className="text-xs text-gray-400">
                                {result.count} vote{result.count !== 1 ? 's' : ''} ({result.percentage.toFixed(0)}%)
                              </span>
                            </div>
                            
                            {voted || expired ? (
                              <Progress value={result.percentage} className="h-2" />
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
                      </div>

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