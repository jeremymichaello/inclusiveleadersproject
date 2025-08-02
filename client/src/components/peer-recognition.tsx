import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Award, Star, Users, Heart, Lightbulb, Trophy, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface PeerRecognition {
  id: string;
  fromUserId: string;
  toUserId: string;
  moduleId: string | null;
  teamId: string | null;
  type: string;
  message: string | null;
  createdAt: string;
  giver: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
  };
  receiver: {
    id: string;
    firstName: string;
    lastName: string;
    profileImageUrl: string;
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
  };
}

interface PeerRecognitionProps {
  teamId?: string;
  moduleId?: string;
}

const recognitionTypes = [
  { value: "helpful", label: "Helpful", icon: Heart, color: "text-pink-400", description: "Always ready to help others" },
  { value: "insightful", label: "Insightful", icon: Lightbulb, color: "text-yellow-400", description: "Shares valuable insights" },
  { value: "supportive", label: "Supportive", icon: Users, color: "text-blue-400", description: "Provides great support" },
  { value: "leader", label: "Leadership", icon: Trophy, color: "text-purple-400", description: "Shows leadership qualities" },
];

export default function PeerRecognition({ teamId, moduleId }: PeerRecognitionProps) {
  const queryClient = useQueryClient();
  const [showNewRecognition, setShowNewRecognition] = useState(false);
  const [newRecognition, setNewRecognition] = useState({
    toUserId: "",
    type: "",
    message: "",
  });

  const { data: recognitions = [], isLoading } = useQuery<PeerRecognition[]>({
    queryKey: ["/api/peer-recognition/team", teamId],
    queryFn: () => apiRequest("GET", `/api/peer-recognition/team/${teamId}`),
    enabled: !!teamId,
  });

  const { data: teamMembers = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/teams", teamId, "members"],
    queryFn: () => apiRequest("GET", `/api/teams/${teamId}/members`),
    enabled: !!teamId,
  });

  const createRecognitionMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/peer-recognition", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/peer-recognition/team", teamId] });
      setNewRecognition({ toUserId: "", type: "", message: "" });
      setShowNewRecognition(false);
    },
  });

  const handleCreateRecognition = () => {
    if (newRecognition.toUserId && newRecognition.type) {
      createRecognitionMutation.mutate({
        ...newRecognition,
        teamId,
        moduleId,
      });
    }
  };

  const getTypeConfig = (type: string) => {
    return recognitionTypes.find(t => t.value === type) || recognitionTypes[0];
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
            <Award className="h-5 w-5" />
            Peer Recognition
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
          <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/50">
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
                        {member.user.firstName} {member.user.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Recognition type:</label>
                <div className="grid grid-cols-2 gap-2">
                  {recognitionTypes.map((type) => (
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
                        <type.icon className={`h-4 w-4 ${type.color}`} />
                        <span className="font-medium text-gray-200">{type.label}</span>
                      </div>
                      <p className="text-xs text-gray-400">{type.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Message (optional):</label>
                <Textarea
                  placeholder="Share why you're recognizing this team member..."
                  value={newRecognition.message}
                  onChange={(e) => setNewRecognition(prev => ({ ...prev, message: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-gray-300 min-h-[80px]"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCreateRecognition}
                  disabled={createRecognitionMutation.isPending || !newRecognition.toUserId || !newRecognition.type}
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

        {/* Recognition Wall */}
        <div className="space-y-4">
          {recognitions.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Award className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No recognitions yet. Be the first to appreciate your teammates!</p>
            </div>
          ) : (
            recognitions.map((recognition) => {
              const typeConfig = getTypeConfig(recognition.type);
              const TypeIcon = typeConfig.icon;

              return (
                <div
                  key={recognition.id}
                  className="bg-gradient-to-r from-gray-700/30 to-gray-700/10 rounded-lg p-4 border border-gray-600/50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                        <TypeIcon className="h-5 w-5 text-gray-900" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`text-xs px-2 py-1 border ${typeConfig.color} bg-gray-800/50 border-gray-600`}>
                          {typeConfig.label}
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
                          {" "}recognized{" "}
                          <strong>{recognition.receiver.firstName} {recognition.receiver.lastName}</strong>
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
        </div>

        {/* Recognition Summary */}
        {recognitions.length > 0 && (
          <div className="bg-gray-700/20 rounded-lg p-4 border border-gray-600/30">
            <h4 className="font-medium text-gray-300 mb-3 flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-400" />
              Team Recognition Summary
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recognitionTypes.map((type) => {
                const count = recognitions.filter(r => r.type === type.value).length;
                const TypeIcon = type.icon;
                
                return (
                  <div key={type.value} className="text-center">
                    <div className="flex flex-col items-center gap-1">
                      <TypeIcon className={`h-6 w-6 ${type.color}`} />
                      <span className="text-lg font-bold text-gray-200">{count}</span>
                      <span className="text-xs text-gray-400">{type.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}