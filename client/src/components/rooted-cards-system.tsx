import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Sprout, 
  Mountain, 
  Droplets,
  Compass,
  Eye,
  TrendingUp,
  RotateCcw,
  Target,
  Lightbulb,
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Play,
  Pause,
  ArrowRight,
  Shuffle,
  Star,
  Heart,
  Zap
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RootedCard {
  id: string;
  cardType: "seed" | "soil" | "water";
  category: string;
  title: string;
  description: string;
  promptText: string;
  storyPrompts?: string[];
  starCompassAlignment: "sensing" | "tracking" | "aligning" | "restoring";
  moduleIds?: string[];
  visualElements?: any;
  difficultyLevel: number;
  isActive: boolean;
}

interface RootedSession {
  id: string;
  sessionType: "individual" | "team" | "guided";
  cardsUsed: string[];
  responses: Record<string, string>;
  insights?: any;
  starCompassWorkflow?: any;
  duration?: number;
  completionStatus: "in_progress" | "completed";
}

export function RootedCardsSystem() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCardType, setSelectedCardType] = useState<"seed" | "soil" | "water">("seed");
  const [currentSession, setCurrentSession] = useState<RootedSession | null>(null);
  const [sessionStep, setSessionStep] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionTimer, setSessionTimer] = useState(0);
  const [starCompassStep, setStarCompassStep] = useState<"sensing" | "tracking" | "aligning" | "restoring">("sensing");

  const { data: seedCards } = useQuery({
    queryKey: ['/api/rooted-cards', 'seed'],
    queryFn: async () => {
      const response = await fetch('/api/rooted-cards?cardType=seed');
      if (!response.ok) throw new Error('Failed to fetch seed cards');
      return response.json();
    },
  });

  const { data: soilCards } = useQuery({
    queryKey: ['/api/rooted-cards', 'soil'],
    queryFn: async () => {
      const response = await fetch('/api/rooted-cards?cardType=soil');
      if (!response.ok) throw new Error('Failed to fetch soil cards');
      return response.json();
    },
  });

  const { data: waterCards } = useQuery({
    queryKey: ['/api/rooted-cards', 'water'],
    queryFn: async () => {
      const response = await fetch('/api/rooted-cards?cardType=water');
      if (!response.ok) throw new Error('Failed to fetch water cards');
      return response.json();
    },
  });

  const { data: mySessions } = useQuery({
    queryKey: ['/api/rooted-sessions'],
    queryFn: async () => {
      const response = await fetch('/api/rooted-sessions');
      if (!response.ok) throw new Error('Failed to fetch sessions');
      return response.json();
    },
  });

  const createSession = useMutation({
    mutationFn: async (sessionData: any) => {
      const response = await fetch('/api/rooted-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData),
      });
      if (!response.ok) throw new Error('Failed to create session');
      return response.json();
    },
    onSuccess: (session) => {
      setCurrentSession(session);
      setIsSessionActive(true);
      toast({ title: "ROOTED session started!" });
    },
  });

  const completeSession = useMutation({
    mutationFn: async ({ sessionId, insights, starCompassWorkflow }: any) => {
      const response = await fetch(`/api/rooted-sessions/${sessionId}/complete`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ insights, starCompassWorkflow }),
      });
      if (!response.ok) throw new Error('Failed to complete session');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "ROOTED session completed!" });
      queryClient.invalidateQueries({ queryKey: ['/api/rooted-sessions'] });
      resetSession();
    },
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSessionActive) {
      interval = setInterval(() => {
        setSessionTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);

  const getCardTypeIcon = (type: "seed" | "soil" | "water") => {
    switch (type) {
      case "seed": return Sprout;
      case "soil": return Mountain;
      case "water": return Droplets;
    }
  };

  const getCardTypeColor = (type: "seed" | "soil" | "water") => {
    switch (type) {
      case "seed": return "from-green-500 to-emerald-600";
      case "soil": return "from-amber-600 to-orange-700";
      case "water": return "from-blue-500 to-cyan-600";
    }
  };

  const getStarCompassIcon = (step: string) => {
    switch (step) {
      case "sensing": return Eye;
      case "tracking": return TrendingUp;
      case "aligning": return Target;
      case "restoring": return RotateCcw;
      default: return Compass;
    }
  };

  const startGuidedSession = async () => {
    // Select a balanced set of cards for a guided session
    const selectedCards = [
      ...(seedCards?.slice(0, 2) || []),
      ...(soilCards?.slice(0, 2) || []),
      ...(waterCards?.slice(0, 2) || []),
    ];

    const sessionData = {
      sessionType: "guided",
      cardsUsed: selectedCards.map(card => card.id),
      responses: {},
    };

    createSession.mutate(sessionData);
  };

  const handleCardResponse = (cardId: string, response: string) => {
    setResponses(prev => ({
      ...prev,
      [cardId]: response,
    }));
  };

  const proceedToNextStep = () => {
    if (sessionStep < (currentSession?.cardsUsed.length || 0) - 1) {
      setSessionStep(prev => prev + 1);
    } else {
      // Session complete, move to insights phase
      completeCurrentSession();
    }
  };

  const completeCurrentSession = () => {
    if (!currentSession) return;

    const insights = generateInsights();
    const starCompassWorkflow = generateStarCompassWorkflow();

    completeSession.mutate({
      sessionId: currentSession.id,
      insights,
      starCompassWorkflow,
    });
  };

  const generateInsights = () => {
    const responseCount = Object.keys(responses).length;
    const insights = {
      totalReflections: responseCount,
      keyThemes: extractKeyThemes(),
      growthAreas: identifyGrowthAreas(),
      actionItems: generateActionItems(),
      starCompassProgress: {
        sensing: responseCount > 0,
        tracking: responseCount > 2,
        aligning: responseCount > 4,
        restoring: responseCount > 5,
      },
    };
    return insights;
  };

  const generateStarCompassWorkflow = () => {
    return {
      currentStep: starCompassStep,
      completedSteps: ["sensing", "tracking"],
      nextActions: ["Continue aligning goals", "Develop restoration plan"],
      progress: (sessionStep + 1) / (currentSession?.cardsUsed.length || 1) * 100,
    };
  };

  const extractKeyThemes = () => {
    // Simple keyword extraction from responses
    const allText = Object.values(responses).join(" ").toLowerCase();
    const commonWords = ["leadership", "team", "growth", "challenge", "opportunity", "collaboration"];
    return commonWords.filter(word => allText.includes(word));
  };

  const identifyGrowthAreas = () => {
    // Based on soil cards (challenges) responses
    return ["Communication", "Delegation", "Strategic Thinking"];
  };

  const generateActionItems = () => {
    return [
      "Schedule weekly team check-ins",
      "Develop personal leadership development plan", 
      "Practice active listening techniques",
    ];
  };

  const resetSession = () => {
    setCurrentSession(null);
    setIsSessionActive(false);
    setSessionStep(0);
    setResponses({});
    setSessionTimer(0);
    setStarCompassStep("sensing");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentCard = () => {
    if (!currentSession || !currentSession.cardsUsed) return null;
    const cardId = currentSession.cardsUsed[sessionStep];
    const allCards = [...(seedCards || []), ...(soilCards || []), ...(waterCards || [])];
    return allCards.find(card => card.id === cardId);
  };

  const currentCard = getCurrentCard();
  const CardTypeIcon = currentCard ? getCardTypeIcon(currentCard.cardType) : Sprout;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Compass className="h-8 w-8" />
            ROOTED Digital Cards
          </h1>
          <p className="text-muted-foreground">
            Opportunity, barriers, and restoration through guided reflection
          </p>
        </div>
        {!isSessionActive && (
          <Button onClick={startGuidedSession} size="lg">
            <Play className="h-4 w-4 mr-2" />
            Start Guided Session
          </Button>
        )}
      </div>

      {/* Active Session Interface */}
      {isSessionActive && currentSession && currentCard && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-full bg-gradient-to-r ${getCardTypeColor(currentCard.cardType)}`}>
                  <CardTypeIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {currentCard.title}
                    <Badge variant="outline" className="capitalize">
                      {currentCard.cardType} Card
                    </Badge>
                  </CardTitle>
                  <p className="text-muted-foreground">{currentCard.category}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Clock className="h-4 w-4" />
                  {formatTime(sessionTimer)}
                </div>
                <Progress 
                  value={(sessionStep + 1) / currentSession.cardsUsed.length * 100} 
                  className="w-32"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Card {sessionStep + 1} of {currentSession.cardsUsed.length}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{currentCard.description}</p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Reflection Prompt</h3>
              <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertDescription className="font-medium">
                  {currentCard.promptText}
                </AlertDescription>
              </Alert>
            </div>

            {currentCard.storyPrompts && currentCard.storyPrompts.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">Story Prompts</h3>
                <div className="space-y-2">
                  {currentCard.storyPrompts.map((prompt, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>{prompt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="font-medium mb-2">Your Reflection</h3>
              <Textarea
                placeholder="Take your time to reflect deeply on this prompt..."
                value={responses[currentCard.id] || ""}
                onChange={(e) => handleCardResponse(currentCard.id, e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={proceedToNextStep}
                disabled={!responses[currentCard.id]?.trim()}
                className="flex-1"
              >
                {sessionStep < currentSession.cardsUsed.length - 1 ? (
                  <>
                    Next Card
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  <>
                    Complete Session
                    <CheckCircle className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={resetSession}>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Card Browser */}
      {!isSessionActive && (
        <Tabs defaultValue="explore" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="explore">Explore Cards</TabsTrigger>
            <TabsTrigger value="sessions">My Sessions</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="star-compass">STAR Compass</TabsTrigger>
          </TabsList>

          <TabsContent value="explore" className="space-y-6">
            <div className="flex gap-2 mb-6">
              <Button
                variant={selectedCardType === "seed" ? "default" : "outline"}
                onClick={() => setSelectedCardType("seed")}
                className="flex items-center gap-2"
              >
                <Sprout className="h-4 w-4" />
                Seed Cards
                <Badge variant="secondary">{seedCards?.length || 0}</Badge>
              </Button>
              <Button
                variant={selectedCardType === "soil" ? "default" : "outline"}
                onClick={() => setSelectedCardType("soil")}
                className="flex items-center gap-2"
              >
                <Mountain className="h-4 w-4" />
                Soil Cards
                <Badge variant="secondary">{soilCards?.length || 0}</Badge>
              </Button>
              <Button
                variant={selectedCardType === "water" ? "default" : "outline"}
                onClick={() => setSelectedCardType("water")}
                className="flex items-center gap-2"
              >
                <Droplets className="h-4 w-4" />
                Water Cards
                <Badge variant="secondary">{waterCards?.length || 0}</Badge>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(selectedCardType === "seed" ? seedCards : 
                selectedCardType === "soil" ? soilCards : waterCards)?.map((card: RootedCard) => {
                const CardIcon = getCardTypeIcon(card.cardType);
                const StarCompassIcon = getStarCompassIcon(card.starCompassAlignment);
                
                return (
                  <Card key={card.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${getCardTypeColor(card.cardType)}`}>
                          <CardIcon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{card.title}</h4>
                          <p className="text-sm text-muted-foreground">{card.category}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {card.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <StarCompassIcon className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground capitalize">
                            {card.starCompassAlignment}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: card.difficultyLevel }, (_, i) => (
                            <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">My ROOTED Sessions</h3>
              <Button variant="outline" onClick={startGuidedSession}>
                <Plus className="h-4 w-4 mr-2" />
                New Session
              </Button>
            </div>
            
            <div className="space-y-3">
              {mySessions?.map((session: any) => (
                <Card key={session.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium capitalize">{session.sessionType} Session</h4>
                        <p className="text-sm text-muted-foreground">
                          {session.cardsUsed?.length || 0} cards • {session.duration || 0} minutes
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(session.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={session.completionStatus === "completed" ? "default" : "secondary"}
                        >
                          {session.completionStatus}
                        </Badge>
                        {session.completionStatus === "completed" && (
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            View Insights
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Reflection Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-2xl font-bold">12</p>
                      <p className="text-sm text-muted-foreground">Total Sessions</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">36</p>
                      <p className="text-sm text-muted-foreground">Cards Explored</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">4.2h</p>
                      <p className="text-sm text-muted-foreground">Total Reflection Time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Key Themes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge>Leadership Growth</Badge>
                    <Badge>Team Collaboration</Badge>
                    <Badge>Communication</Badge>
                    <Badge>Strategic Thinking</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Growth Areas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Delegation</span>
                        <span>Progress</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Active Listening</span>
                        <span>Developing</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="star-compass" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Compass className="h-5 w-5" />
                  STAR Compass Workflow
                </CardTitle>
                <p className="text-muted-foreground">
                  Sensing → Tracking → Aligning → Restoring
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { step: "sensing", icon: Eye, title: "Sensing", description: "Awareness and observation" },
                    { step: "tracking", icon: TrendingUp, title: "Tracking", description: "Monitoring progress" },
                    { step: "aligning", icon: Target, title: "Aligning", description: "Goal alignment" },
                    { step: "restoring", icon: RotateCcw, title: "Restoring", description: "Balance and renewal" },
                  ].map(({ step, icon: Icon, title, description }) => (
                    <Card key={step} className={`cursor-pointer transition-all ${starCompassStep === step ? 'ring-2 ring-primary' : ''}`}>
                      <CardContent className="p-4 text-center">
                        <Icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                        <h4 className="font-medium mb-1">{title}</h4>
                        <p className="text-xs text-muted-foreground">{description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}