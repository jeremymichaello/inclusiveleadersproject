import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Send, ThumbsUp, Reply, Plus, Compass, Sprout, Users, Lightbulb, Shuffle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface Discussion {
  id: string;
  moduleId: string;
  teamId: string | null;
  userId: string;
  title: string;
  content: string;
  type: string;
  upvotes: number;
  createdAt: string;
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
  repliesCount: number;
  rootedPrompt?: string;
  starCompassContext?: string;
}

interface DiscussionReply {
  id: string;
  discussionId: string;
  userId: string;
  content: string;
  upvotes: number;
  createdAt: string;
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
  starCompassInsight?: string;
}

interface TeamDiscussionsProps {
  moduleId: string;
  teamId?: string;
}

const rootedPrompts = [
  "What seeds of wisdom emerged from this discussion?",
  "How does our team environment (soil) support or challenge this initiative?",
  "What nourishment (water) does our team need to grow in this area?",
  "What core values (seeds) should guide our decision here?",
  "How can we adapt to the changing environment (soil) around us?",
  "What new growth (water) opportunities do we see ahead?",
  "What deeply rooted beliefs are influencing our perspective?",
  "How might different cultural soils reshape our approach?"
];

const starCompassInsights = {
  north: "Vision-focused leaders drive toward long-term goals and inspire action",
  east: "Analysis-focused leaders provide structure and systematic thinking",
  south: "People-focused leaders build relationships and ensure inclusion",
  west: "Innovation-focused leaders encourage creativity and adaptability"
};

const discussionTypes = [
  { value: "discussion", label: "Open Discussion", icon: MessageSquare, description: "General team conversation" },
  { value: "question", label: "Question", icon: Lightbulb, description: "Seeking answers and insights" },
  { value: "insight", label: "Insight", icon: Compass, description: "Sharing key learnings" },
  { value: "rooted_reflection", label: "ROOTED Reflection", icon: Sprout, description: "Values-based discussion" },
  { value: "compass_perspective", label: "Compass Perspective", icon: Users, description: "Leadership style viewpoint" }
];

export default function TeamDiscussions({ moduleId, teamId }: TeamDiscussionsProps) {
  const queryClient = useQueryClient();
  const [showNewDiscussion, setShowNewDiscussion] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState({ 
    title: "", 
    content: "", 
    type: "discussion",
    rootedPrompt: "",
    starCompassContext: ""
  });
  const [selectedDiscussion, setSelectedDiscussion] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [showPromptSuggestions, setShowPromptSuggestions] = useState(false);

  const { data: discussions = [], isLoading } = useQuery<Discussion[]>({
    queryKey: ["/api/discussions/module", moduleId, teamId],
  });

  const { data: teamProfiles = [] } = useQuery({
    queryKey: ["/api/teams", teamId, "leadership-profiles"],
    queryFn: () => apiRequest("GET", `/api/teams/${teamId}/leadership-profiles`),
    enabled: !!teamId,
  });

  const { data: replies = [] } = useQuery<DiscussionReply[]>({
    queryKey: ["/api/discussions", selectedDiscussion, "replies"],
    queryFn: () => apiRequest("GET", `/api/discussions/${selectedDiscussion}/replies`),
    enabled: !!selectedDiscussion,
  });

  const createDiscussionMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/discussions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/discussions/module", moduleId] });
      setNewDiscussion({ title: "", content: "", type: "discussion" });
      setShowNewDiscussion(false);
    },
  });

  const createReplyMutation = useMutation({
    mutationFn: ({ discussionId, content }: { discussionId: string; content: string }) =>
      apiRequest("POST", `/api/discussions/${discussionId}/replies`, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/discussions", selectedDiscussion, "replies"] });
      setReplyContent("");
    },
  });

  const voteOnDiscussionMutation = useMutation({
    mutationFn: ({ discussionId, voteType }: { discussionId: string; voteType: string }) =>
      apiRequest("POST", `/api/discussions/${discussionId}/vote`, { voteType }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/discussions/module", moduleId] });
    },
  });

  const handleCreateDiscussion = () => {
    if (newDiscussion.title.trim() && newDiscussion.content.trim()) {
      createDiscussionMutation.mutate({
        ...newDiscussion,
        moduleId,
        teamId,
      });
    }
  };

  const handlePromptSelect = (prompt: string) => {
    setNewDiscussion(prev => ({ 
      ...prev, 
      rootedPrompt: prompt,
      title: prev.title || prompt,
      type: "rooted_reflection"
    }));
    setShowPromptSuggestions(false);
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

  const getTeamProfileInsights = () => {
    if (!teamProfiles.length) return null;
    
    const profileCounts = teamProfiles.reduce((acc: any, profile: any) => {
      acc[profile.profileType] = (acc[profile.profileType] || 0) + 1;
      return acc;
    }, {});
    
    const dominantProfiles = Object.entries(profileCounts)
      .sort(([,a], [,b]) => (b as number) - (a as number))
      .slice(0, 2);
    
    return {
      totalMembers: teamProfiles.length,
      dominantProfiles,
      diversity: Object.keys(profileCounts).length
    };
  };

  const handleCreateReply = () => {
    if (replyContent.trim() && selectedDiscussion) {
      createReplyMutation.mutate({
        discussionId: selectedDiscussion,
        content: replyContent,
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "question": return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "insight": return "bg-green-500/20 text-green-300 border-green-500/30";
      case "rooted_reflection": return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      case "compass_perspective": return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      default: return "bg-orange-500/20 text-orange-300 border-orange-500/30";
    }
  };

  const getTypeIcon = (type: string) => {
    const typeData = discussionTypes.find(t => t.value === type);
    return typeData ? typeData.icon : MessageSquare;
  };

  const teamInsights = getTeamProfileInsights();

  if (isLoading) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-6">
          <div className="space-y-4">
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
            <MessageSquare className="h-5 w-5" />
            Team Discussions
            {teamInsights && (
              <Badge variant="outline" className="ml-2 text-xs">
                {teamInsights.totalMembers} members, {teamInsights.diversity} styles
              </Badge>
            )}
          </CardTitle>
          <Button
            onClick={() => setShowNewDiscussion(!showNewDiscussion)}
            size="sm"
            className="themed-btn"
          >
            <Plus className="h-4 w-4 mr-1" />
            New Discussion
          </Button>
        </div>
        
        {teamInsights && teamInsights.dominantProfiles.length > 0 && (
          <div className="mt-3 p-3 bg-gray-800/30 rounded-lg border border-gray-600/50">
            <p className="text-sm text-gray-300 mb-2">Team Leadership Composition:</p>
            <div className="flex flex-wrap gap-2">
              {teamInsights.dominantProfiles.map(([profileType, count]) => (
                <Badge key={profileType} className={`text-xs ${getProfileBadgeColor(profileType)}`}>
                  {profileType}: {count} member{count !== 1 ? 's' : ''}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* New Discussion Form */}
        {showNewDiscussion && (
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-200">Start a New Discussion</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPromptSuggestions(!showPromptSuggestions)}
                className="text-emerald-400 hover:text-emerald-300"
              >
                <Sprout className="h-4 w-4 mr-1" />
                ROOTED Prompts
              </Button>
            </div>

            {showPromptSuggestions && (
              <div className="bg-emerald-900/20 rounded-lg p-3 border border-emerald-500/30">
                <p className="text-sm text-emerald-300 mb-2">Choose a ROOTED prompt to guide your discussion:</p>
                <div className="grid gap-2 max-h-40 overflow-y-auto">
                  {rootedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handlePromptSelect(prompt)}
                      className="text-left text-sm text-gray-300 hover:text-emerald-300 hover:bg-emerald-900/30 p-2 rounded transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                  <Button
                    onClick={() => {
                      const randomPrompt = rootedPrompts[Math.floor(Math.random() * rootedPrompts.length)];
                      handlePromptSelect(randomPrompt);
                    }}
                    size="sm"
                    variant="outline"
                    className="mt-2 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/20"
                  >
                    <Shuffle className="h-4 w-4 mr-1" />
                    Random Prompt
                  </Button>
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <Select 
                  value={newDiscussion.type} 
                  onValueChange={(value) => setNewDiscussion(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="w-60 bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue placeholder="Select discussion type..." />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {discussionTypes.map((type) => {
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
              
              {newDiscussion.rootedPrompt && (
                <div className="bg-emerald-900/20 rounded-lg p-3 border border-emerald-500/30">
                  <p className="text-sm text-emerald-300 italic">Prompt: "{newDiscussion.rootedPrompt}"</p>
                </div>
              )}
              
              <Input
                placeholder="Discussion title..."
                value={newDiscussion.title}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, title: e.target.value }))}
                className="bg-gray-700 border-gray-600 text-gray-300"
              />
              
              <Textarea
                placeholder={newDiscussion.type === 'rooted_reflection' 
                  ? "Share your reflection on this prompt..." 
                  : "Share your thoughts..."}
                value={newDiscussion.content}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, content: e.target.value }))}
                className="bg-gray-700 border-gray-600 text-gray-300 min-h-[100px]"
              />
              
              <div className="flex gap-2">
                <Button
                  onClick={handleCreateDiscussion}
                  disabled={createDiscussionMutation.isPending}
                  size="sm"
                  className="themed-btn"
                >
                  <Send className="h-4 w-4 mr-1" />
                  {createDiscussionMutation.isPending ? "Posting..." : "Post Discussion"}
                </Button>
                <Button
                  onClick={() => {
                    setShowNewDiscussion(false);
                    setShowPromptSuggestions(false);
                    setNewDiscussion({ title: "", content: "", type: "discussion", rootedPrompt: "", starCompassContext: "" });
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

        {/* Discussions List */}
        <div className="space-y-3">
          {discussions.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No discussions yet. Start the conversation!</p>
            </div>
          ) : (
            discussions.map((discussion) => (
              <div
                key={discussion.id}
                className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50 hover:border-gray-500/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 relative">
                    {discussion.user.profileImageUrl ? (
                      <img
                        src={discussion.user.profileImageUrl}
                        alt={`${discussion.user.firstName} ${discussion.user.lastName}`}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-bold text-gray-900">
                        {discussion.user.firstName?.[0]}{discussion.user.lastName?.[0]}
                      </span>
                    )}
                    {discussion.user.leadershipProfile && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center border border-gray-600">
                        <Compass className="h-2 w-2 text-orange-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge className={`text-xs px-2 py-1 border ${getTypeColor(discussion.type)} flex items-center gap-1`}>
                        {(() => {
                          const Icon = getTypeIcon(discussion.type);
                          return <Icon className="h-3 w-3" />;
                        })()}
                        {discussionTypes.find(t => t.value === discussion.type)?.label || discussion.type}
                      </Badge>
                      {discussion.user.leadershipProfile && (
                        <Badge className={`text-xs px-2 py-1 border ${getProfileBadgeColor(discussion.user.leadershipProfile.profileType)}`}>
                          {discussion.user.leadershipProfile.profileType}
                        </Badge>
                      )}
                      <span className="text-sm text-gray-400">
                        by {discussion.user.firstName} {discussion.user.lastName}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(discussion.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    
                    {discussion.user.leadershipProfile && (
                      <div className="mb-2 text-xs text-gray-400 italic">
                        {starCompassInsights[discussion.user.leadershipProfile.primaryDirection as keyof typeof starCompassInsights]}
                      </div>
                    )}
                    
                    <h4 className="font-medium text-gray-200 mb-2">{discussion.title}</h4>
                    
                    {discussion.rootedPrompt && (
                      <div className="mb-2 p-2 bg-emerald-900/20 rounded border border-emerald-500/30">
                        <p className="text-xs text-emerald-300 mb-1">ROOTED Prompt:</p>
                        <p className="text-sm text-emerald-200 italic">"{discussion.rootedPrompt}"</p>
                      </div>
                    )}
                    
                    <p className="text-gray-300 text-sm mb-3">{discussion.content}</p>
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => voteOnDiscussionMutation.mutate({ discussionId: discussion.id, voteType: "up" })}
                        className="flex items-center gap-1 text-gray-400 hover:text-orange-400 transition-colors rounded-lg px-2 py-1 hover:bg-orange-400/10"
                      >
                        <ThumbsUp className="h-4 w-4" />
                        <span className="text-sm">{discussion.upvotes}</span>
                      </button>
                      
                      <button
                        onClick={() => setSelectedDiscussion(selectedDiscussion === discussion.id ? null : discussion.id)}
                        className="flex items-center gap-1 text-gray-400 hover:text-blue-400 transition-colors rounded-lg px-2 py-1 hover:bg-blue-400/10"
                      >
                        <Reply className="h-4 w-4" />
                        <span className="text-sm">{discussion.repliesCount} replies</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Replies Section */}
                {selectedDiscussion === discussion.id && (
                  <div className="mt-4 pl-11 space-y-3">
                    {replies.map((reply) => (
                      <div key={reply.id} className="bg-gray-800/50 rounded-lg p-3 border border-gray-600/30">
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 relative">
                            <span className="text-xs font-bold text-gray-900">
                              {reply.user.firstName?.[0]}
                            </span>
                            {reply.user.leadershipProfile && (
                              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gray-800 rounded-full flex items-center justify-center border border-gray-600">
                                <Compass className="h-1.5 w-1.5 text-orange-400" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="text-sm font-medium text-gray-300">
                                {reply.user.firstName} {reply.user.lastName}
                              </span>
                              {reply.user.leadershipProfile && (
                                <Badge className={`text-xs px-1 py-0 border ${getProfileBadgeColor(reply.user.leadershipProfile.profileType)}`}>
                                  {reply.user.leadershipProfile.profileType}
                                </Badge>
                              )}
                              <span className="text-xs text-gray-500">
                                {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                              </span>
                            </div>
                            {reply.starCompassInsight && (
                              <div className="mb-1 text-xs text-blue-400 italic">
                                💡 {reply.starCompassInsight}
                              </div>
                            )}
                            <p className="text-sm text-gray-300">{reply.content}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Reply Form */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Write a reply..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="bg-gray-700 border-gray-600 text-gray-300"
                        onKeyPress={(e) => e.key === 'Enter' && handleCreateReply()}
                      />
                      <a 
                        href="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-md border border-gray-600 transition-colors"
                        title="View Star Image"
                      >
                        ⭐
                      </a>
                      <Button
                        onClick={handleCreateReply}
                        disabled={createReplyMutation.isPending}
                        size="sm"
                        className="themed-btn"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}