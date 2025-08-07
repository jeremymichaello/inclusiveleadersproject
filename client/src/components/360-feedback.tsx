import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Users, Send, Star, X, UserCheck, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface FeedbackProps {
  onComplete: () => void;
  onCancel: () => void;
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

interface Assessment {
  id: string;
  assessorId: string;
  subjectUserId: string;
  type: string;
  competencyScores: Record<string, number>;
  narrativeFeedback: string | null;
  status: string;
  createdAt: string;
  assessorUser: {
    id: string;
    firstName: string;
    lastName: string;
  };
  subjectUser: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

const competencyAreas = [
  {
    key: "communication",
    name: "Communication",
    description: "Clarity, listening, and effective information sharing"
  },
  {
    key: "collaboration",
    name: "Collaboration", 
    description: "Teamwork, cooperation, and building partnerships"
  },
  {
    key: "leadership",
    name: "Leadership",
    description: "Vision, influence, and guiding others toward goals"
  },
  {
    key: "adaptability",
    name: "Adaptability",
    description: "Flexibility, resilience, and embracing change"
  },
  {
    key: "problem_solving",
    name: "Problem Solving",
    description: "Analysis, creativity, and finding effective solutions"
  },
  {
    key: "accountability", 
    name: "Accountability",
    description: "Reliability, ownership, and follow-through"
  },
  {
    key: "empathy",
    name: "Empathy & Inclusion",
    description: "Understanding others and creating inclusive environments"
  },
  {
    key: "growth_mindset",
    name: "Growth Mindset",
    description: "Learning orientation and continuous improvement"
  }
];

export default function Feedback360({ onComplete, onCancel }: FeedbackProps) {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("give-feedback");
  const [selectedPeer, setSelectedPeer] = useState("");
  const [competencyScores, setCompetencyScores] = useState<Record<string, number>>({});
  const [narrativeFeedback, setNarrativeFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: userTeams = [] } = useQuery<any[]>({
    queryKey: ["/api/teams/my"],
  });

  const { data: teamMembers = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/teams", userTeams[0]?.id, "members"],
    enabled: !!userTeams[0]?.id,
  });

  const { data: receivedAssessments = [] } = useQuery<Assessment[]>({
    queryKey: ["/api/assessments/received"],
  });

  const { data: pendingAssessments = [] } = useQuery<Assessment[]>({
    queryKey: ["/api/assessments/pending"],
  });

  const createAssessmentMutation = useMutation({
    mutationFn: (assessmentData: any) => apiRequest("/api/assessments", { method: "POST", body: JSON.stringify(assessmentData), headers: { "Content-Type": "application/json" }}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments/received"] });
      queryClient.invalidateQueries({ queryKey: ["/api/assessments/pending"] });
      setSelectedPeer("");
      setCompetencyScores({});
      setNarrativeFeedback("");
    },
  });

  const completeAssessmentMutation = useMutation({
    mutationFn: ({ assessmentId, competencyScores, narrativeFeedback }: any) =>
      apiRequest(`/api/assessments/${assessmentId}/complete`, { 
        method: "PUT", 
        body: JSON.stringify({ competencyScores, narrativeFeedback }), 
        headers: { "Content-Type": "application/json" }
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments/received"] });
      queryClient.invalidateQueries({ queryKey: ["/api/assessments/pending"] });
    },
  });

  const handleScoreChange = (competency: string, value: number[]) => {
    setCompetencyScores(prev => ({
      ...prev,
      [competency]: value[0]
    }));
  };

  const handleGiveFeedback = async () => {
    if (!selectedPeer) return;

    setIsSubmitting(true);
    try {
      await createAssessmentMutation.mutateAsync({
        subjectUserId: selectedPeer,
        type: "360_feedback",
        competencyScores,
        narrativeFeedback: narrativeFeedback.trim() || null,
      });
    } catch (error) {
      // Error creating assessment
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteAssessment = async (assessmentId: string) => {
    setIsSubmitting(true);
    try {
      await completeAssessmentMutation.mutateAsync({
        assessmentId,
        competencyScores,
        narrativeFeedback: narrativeFeedback.trim() || null,
      });
    } catch (error) {
      // Error completing assessment
    } finally {
      setIsSubmitting(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 4) return "text-green-400";
    if (score >= 3) return "text-yellow-400";
    return "text-red-400";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 4.5) return "Exceptional";
    if (score >= 4) return "Strong";
    if (score >= 3.5) return "Good";
    if (score >= 3) return "Developing";
    if (score >= 2) return "Needs Improvement";
    return "Significant Growth Needed";
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-blue-700 bg-gradient-to-b from-blue-900/30 to-gray-900">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-blue-400 flex items-center gap-2">
                <Users className="h-6 w-6" />
                360° Feedback System
              </CardTitle>
              <Button variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-gray-300">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-gray-400 text-sm">
              Give and receive comprehensive feedback to foster growth and development within your team.
            </p>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                <TabsTrigger value="give-feedback" className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Give Feedback
                </TabsTrigger>
                <TabsTrigger value="received" className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  Received ({receivedAssessments.length})
                </TabsTrigger>
                <TabsTrigger value="pending" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Pending ({pendingAssessments.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="give-feedback" className="space-y-6">
                <Card className="bg-blue-900/30 border-blue-700/50">
                  <CardHeader>
                    <CardTitle className="text-blue-300">Provide Feedback to a Team Member</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Select team member to assess:
                      </label>
                      <Select value={selectedPeer} onValueChange={setSelectedPeer}>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                          <SelectValue placeholder="Choose a team member..." />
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

                    {selectedPeer && (
                      <>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-200">Rate competency areas (1-5 scale):</h4>
                          {competencyAreas.map((competency) => (
                            <div key={competency.key} className="space-y-2">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-medium text-gray-300">{competency.name}</p>
                                  <p className="text-sm text-gray-400">{competency.description}</p>
                                </div>
                                <div className="text-right">
                                  <span className={`font-bold ${getScoreColor(competencyScores[competency.key] || 3)}`}>
                                    {competencyScores[competency.key] || 3}
                                  </span>
                                  <p className={`text-xs ${getScoreColor(competencyScores[competency.key] || 3)}`}>
                                    {getScoreLabel(competencyScores[competency.key] || 3)}
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-1 justify-center">
                                {[1, 2, 3, 4, 5].map((score) => (
                                  <button
                                    key={score}
                                    onClick={() => handleScoreChange(competency.key, [score])}
                                    className={`w-8 h-8 rounded border ${
                                      (competencyScores[competency.key] || 3) >= score
                                        ? "bg-blue-600 border-blue-500 text-white"
                                        : "bg-gray-700 border-gray-600 text-gray-400 hover:bg-gray-600"
                                    }`}
                                  >
                                    {score}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Narrative feedback (optional):
                          </label>
                          <Textarea
                            value={narrativeFeedback}
                            onChange={(e) => setNarrativeFeedback(e.target.value)}
                            placeholder="Share specific examples, suggestions for growth, or recognition for strengths..."
                            className="bg-gray-700 border-gray-600 text-gray-300 min-h-[100px]"
                          />
                        </div>

                        <Button
                          onClick={handleGiveFeedback}
                          disabled={isSubmitting}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          {isSubmitting ? "Sending Feedback..." : "Send Feedback"}
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="received" className="space-y-4">
                {receivedAssessments.length === 0 ? (
                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardContent className="text-center py-8">
                      <UserCheck className="h-12 w-12 mx-auto mb-3 opacity-50 text-gray-400" />
                      <p className="text-gray-400">No feedback received yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  receivedAssessments.map((assessment) => (
                    <Card key={assessment.id} className="bg-gray-800/50 border-gray-700">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-gray-200">
                              Feedback from {assessment.assessorUser.firstName} {assessment.assessorUser.lastName}
                            </CardTitle>
                            <p className="text-sm text-gray-400">
                              {formatDistanceToNow(new Date(assessment.createdAt), { addSuffix: true })}
                            </p>
                          </div>
                          <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                            {assessment.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {Object.entries(assessment.competencyScores).map(([key, score]) => {
                            const competency = competencyAreas.find(c => c.key === key);
                            return (
                              <div key={key} className="text-center">
                                <p className="text-xs text-gray-400 mb-1">{competency?.name}</p>
                                <div className={`text-lg font-bold ${getScoreColor(score as number)}`}>
                                  {score}
                                  <div className="flex justify-center">
                                    {Array.from({ length: 5 }, (_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-3 w-3 ${
                                          i < (score as number) ? "fill-current" : "opacity-30"
                                        } ${getScoreColor(score as number)}`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        {assessment.narrativeFeedback && (
                          <div className="bg-gray-700/30 rounded-lg p-4">
                            <h4 className="font-medium text-gray-300 mb-2">Narrative Feedback:</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              {assessment.narrativeFeedback}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="pending" className="space-y-4">
                {pendingAssessments.length === 0 ? (
                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardContent className="text-center py-8">
                      <Clock className="h-12 w-12 mx-auto mb-3 opacity-50 text-gray-400" />
                      <p className="text-gray-400">No pending assessments.</p>
                    </CardContent>
                  </Card>
                ) : (
                  pendingAssessments.map((assessment) => (
                    <Card key={assessment.id} className="bg-orange-900/30 border-orange-700/50">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-orange-300">
                              Assessment Request: {assessment.subjectUser.firstName} {assessment.subjectUser.lastName}
                            </CardTitle>
                            <p className="text-sm text-gray-400">
                              Requested {formatDistanceToNow(new Date(assessment.createdAt), { addSuffix: true })}
                            </p>
                          </div>
                          <Badge className="bg-orange-600/20 text-orange-400 border-orange-600/30">
                            Pending
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 mb-4">
                          You've been asked to provide 360° feedback. Please complete the assessment.
                        </p>
                        <Button
                          onClick={() => {
                            setSelectedPeer(assessment.subjectUserId);
                            setActiveTab("give-feedback");
                          }}
                          className="bg-orange-600 hover:bg-orange-700 text-white"
                        >
                          Complete Assessment
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>

            <div className="flex justify-end pt-6 border-t border-gray-700">
              <Button variant="outline" onClick={onComplete} className="text-gray-300 border-gray-600">
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}