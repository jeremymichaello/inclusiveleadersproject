import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Send, ThumbsUp, Reply, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
  };
  repliesCount: number;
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
  };
}

interface TeamDiscussionsProps {
  moduleId: string;
  teamId?: string;
}

export default function TeamDiscussions({ moduleId, teamId }: TeamDiscussionsProps) {
  const queryClient = useQueryClient();
  const [showNewDiscussion, setShowNewDiscussion] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState({ title: "", content: "", type: "discussion" });
  const [selectedDiscussion, setSelectedDiscussion] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");

  const { data: discussions = [], isLoading } = useQuery<Discussion[]>({
    queryKey: ["/api/discussions/module", moduleId, teamId],
    queryFn: () => apiRequest("GET", `/api/discussions/module/${moduleId}${teamId ? `?teamId=${teamId}` : ""}`),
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
      default: return "bg-orange-500/20 text-orange-300 border-orange-500/30";
    }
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
            <MessageSquare className="h-5 w-5" />
            Team Discussions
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
      </CardHeader>

      <CardContent className="space-y-4">
        {/* New Discussion Form */}
        {showNewDiscussion && (
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50">
            <div className="space-y-3">
              <div className="flex gap-2">
                <select
                  value={newDiscussion.type}
                  onChange={(e) => setNewDiscussion(prev => ({ ...prev, type: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-gray-300 rounded px-3 py-1 text-sm"
                >
                  <option value="discussion">Discussion</option>
                  <option value="question">Question</option>
                  <option value="insight">Insight</option>
                </select>
              </div>
              
              <Input
                placeholder="Discussion title..."
                value={newDiscussion.title}
                onChange={(e) => setNewDiscussion(prev => ({ ...prev, title: e.target.value }))}
                className="bg-gray-700 border-gray-600 text-gray-300"
              />
              
              <Textarea
                placeholder="Share your thoughts..."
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
                  onClick={() => setShowNewDiscussion(false)}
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
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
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
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`text-xs px-2 py-1 border ${getTypeColor(discussion.type)}`}>
                        {discussion.type}
                      </Badge>
                      <span className="text-sm text-gray-400">
                        by {discussion.user.firstName} {discussion.user.lastName}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(discussion.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    
                    <h4 className="font-medium text-gray-200 mb-2">{discussion.title}</h4>
                    <p className="text-gray-300 text-sm mb-3">{discussion.content}</p>
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => voteOnDiscussionMutation.mutate({ discussionId: discussion.id, voteType: "up" })}
                        className="flex items-center gap-1 text-gray-400 hover:text-orange-400 transition-colors"
                      >
                        <ThumbsUp className="h-4 w-4" />
                        <span className="text-sm">{discussion.upvotes}</span>
                      </button>
                      
                      <button
                        onClick={() => setSelectedDiscussion(selectedDiscussion === discussion.id ? null : discussion.id)}
                        className="flex items-center gap-1 text-gray-400 hover:text-blue-400 transition-colors"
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
                          <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-gray-900">
                              {reply.user.firstName?.[0]}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-gray-300">
                                {reply.user.firstName} {reply.user.lastName}
                              </span>
                              <span className="text-xs text-gray-500">
                                {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                              </span>
                            </div>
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