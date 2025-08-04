import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Star, ChevronRight, ChevronLeft, Check, Compass, Target, Heart, Lightbulb, HelpCircle, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { apiRequest } from "@/lib/queryClient";

interface StarCompassAssessmentProps {
  onComplete: () => void;
  onCancel: () => void;
}

interface AssessmentQuestion {
  id: string;
  question: string;
  options: {
    value: string;
    text: string;
    direction: "north" | "east" | "south" | "west";
  }[];
}

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  currentSituation: string;
}

// STAR Compass Assessment Questions - Based on current challenging situations
const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: "decision-making-current",
    question: "In your current challenging situation, when making important decisions, you find yourself:",
    options: [
      { value: "1.1", text: "Focusing on the long-term vision and inspiring others toward the goal", direction: "north" },
      { value: "2.1", text: "Analyzing data thoroughly and creating detailed action plans", direction: "east" },
      { value: "3.1", text: "Considering how decisions affect relationships and team morale", direction: "south" },
      { value: "4.1", text: "Encouraging brainstorming and exploring creative alternatives", direction: "west" }
    ]
  },
  {
    id: "current-conflict",
    question: "When conflict arises in your current situation, you are naturally inclined to:",
    options: [
      { value: "1.2", text: "Address it directly and maintain focus on objectives", direction: "north" },
      { value: "2.2", text: "Gather facts and create a systematic resolution process", direction: "east" },
      { value: "3.2", text: "Listen to all perspectives and find common ground", direction: "south" },
      { value: "4.2", text: "Facilitate discussion to uncover innovative solutions", direction: "west" }
    ]
  },
  {
    id: "communication-now",
    question: "In meetings related to your current challenge, you tend to:",
    options: [
      { value: "1.3", text: "Drive the agenda and keep discussions focused on outcomes", direction: "north" },
      { value: "2.3", text: "Present structured information and ask clarifying questions", direction: "east" },
      { value: "3.3", text: "Ensure everyone feels heard and comfortable participating", direction: "south" },
      { value: "4.3", text: "Encourage open dialogue and think outside the box", direction: "west" }
    ]
  },
  {
    id: "stress-response-current",
    question: "Under the pressure of your current situation, you typically:",
    options: [
      { value: "1.4", text: "Take charge and push through obstacles with determination", direction: "north" },
      { value: "2.4", text: "Create detailed plans and break problems into manageable steps", direction: "east" },
      { value: "3.4", text: "Seek support from others and maintain team cohesion", direction: "south" },
      { value: "4.4", text: "Step back to see the bigger picture and explore alternatives", direction: "west" }
    ]
  },
  {
    id: "motivation-current",
    question: "What is motivating you most in your current leadership challenge?",
    options: [
      { value: "1.5", text: "Achieving ambitious goals and driving meaningful change", direction: "north" },
      { value: "2.5", text: "Building efficient systems and delivering quality results", direction: "east" },
      { value: "3.5", text: "Developing people and creating inclusive environments", direction: "south" },
      { value: "4.5", text: "Fostering innovation and exploring new possibilities", direction: "west" }
    ]
  },
  {
    id: "planning-current",
    question: "When planning to address your current challenge, you prefer to:",
    options: [
      { value: "1.6", text: "Set the vision and delegate detailed planning to others", direction: "north" },
      { value: "2.6", text: "Create comprehensive timelines and resource allocation plans", direction: "east" },
      { value: "3.6", text: "Involve the team in collaborative planning sessions", direction: "south" },
      { value: "4.6", text: "Keep plans flexible to allow for creative adaptation", direction: "west" }
    ]
  },
  {
    id: "feedback-current",
    question: "When giving feedback in your current situation, you:",
    options: [
      { value: "1.7", text: "Are direct and focus on performance outcomes", direction: "north" },  
      { value: "2.7", text: "Provide specific examples and actionable improvement steps", direction: "east" },
      { value: "3.7", text: "Consider their feelings and frame feedback constructively", direction: "south" },
      { value: "4.7", text: "Encourage them to explore different approaches", direction: "west" }
    ]
  },
  {
    id: "team-building-current",
    question: "To address your current challenge effectively, you emphasize:",
    options: [
      { value: "1.8", text: "Clear roles, accountability, and results orientation", direction: "north" },
      { value: "2.8", text: "Processes, standards, and continuous improvement", direction: "east" },
      { value: "3.8", text: "Trust, collaboration, and mutual support", direction: "south" },
      { value: "4.8", text: "Creativity, adaptability, and diverse perspectives", direction: "west" }
    ]
  }
];

const directionProfiles = {
  "N/E": {
    type: "N/E",
    primary: "north",
    secondary: "east", 
    name: "Visionary Strategist",
    traits: ["Goal-oriented", "Strategic thinker", "Results-focused", "Analytical"],
    strengths: ["Long-term planning", "Performance management", "Data-driven decisions"],
    challenges: ["May seem distant", "Can overlook feelings", "Impatient with details"],
    naturalTendencies: ["Drives toward vision", "Focuses on outcomes", "Makes quick decisions"],
    stressResponses: ["Becomes more directive", "Focuses intensely on goals", "May isolate"],
    growthAreas: ["Emotional intelligence", "Team inclusion", "Patience with process"],
    communicationStyle: "Direct and strategic, focuses on big picture and results",
    decisionMakingStyle: "Quick, vision-driven decisions based on strategic analysis",
    leadershipPhilosophy: "Lead with vision and strategic thinking to achieve ambitious goals"
  },
  "E/N": {
    type: "E/N", 
    primary: "east",
    secondary: "north",
    name: "Strategic Executor",
    traits: ["Systematic", "Achievement-focused", "Detail-oriented", "Decisive"],
    strengths: ["Project management", "Quality assurance", "Goal achievement"],
    challenges: ["May be overly critical", "Can miss innovation", "Rigid planning"],
    naturalTendencies: ["Creates detailed plans", "Focuses on quality", "Drives execution"],
    stressResponses: ["Becomes more controlling", "Over-analyzes", "Increases standards"],
    growthAreas: ["Flexibility", "Creative thinking", "People focus"],
    communicationStyle: "Structured and precise, emphasizes facts and action plans",
    decisionMakingStyle: "Thorough analysis followed by decisive action toward goals",
    leadershipPhilosophy: "Lead through systematic excellence and disciplined execution"
  },
  "N/W": {
    type: "N/W",
    primary: "north", 
    secondary: "west",
    name: "Inspirational Innovator",
    traits: ["Visionary", "Creative", "Energetic", "Influential"],
    strengths: ["Innovation leadership", "Change management", "Inspiring others"],
    challenges: ["May lack follow-through", "Can be unrealistic", "Scattered focus"],
    naturalTendencies: ["Generates big ideas", "Inspires change", "Seeks possibilities"],
    stressResponses: ["Becomes scattered", "Avoids details", "Seeks new directions"],
    growthAreas: ["Follow-through", "Practical planning", "Attention to detail"],
    communicationStyle: "Inspiring and creative, paints compelling visions of the future",
    decisionMakingStyle: "Intuitive and innovative, based on vision and possibilities",
    leadershipPhilosophy: "Lead through inspiration and innovative thinking to create breakthrough results"
  },
  "W/N": {
    type: "W/N",
    primary: "west",
    secondary: "north", 
    name: "Creative Catalyst",
    traits: ["Innovative", "Ambitious", "Flexible", "Inspiring"],
    strengths: ["Creative problem-solving", "Change leadership", "Vision communication"],
    challenges: ["May seem unpredictable", "Can neglect routine", "Impatient with constraints"],
    naturalTendencies: ["Seeks creative solutions", "Challenges status quo", "Adapts quickly"],
    stressResponses: ["Becomes restless", "Avoids routine tasks", "Seeks new challenges"],
    growthAreas: ["Consistency", "Attention to process", "Patience with others"],
    communicationStyle: "Dynamic and engaging, encourages creative thinking and exploration",
    decisionMakingStyle: "Creative and adaptive, balancing innovation with strategic direction",
    leadershipPhilosophy: "Lead through creative innovation while maintaining focus on meaningful goals"
  },
  "E/S": {
    type: "E/S",
    primary: "east",
    secondary: "south",
    name: "Supportive Organizer", 
    traits: ["Systematic", "Caring", "Reliable", "Thorough"],
    strengths: ["Team development", "Process improvement", "Quality focus"],
    challenges: ["May avoid conflict", "Can be slow to decide", "Perfectionist tendencies"],
    naturalTendencies: ["Builds supportive systems", "Focuses on team needs", "Ensures quality"],
    stressResponses: ["Becomes overly cautious", "Avoids confrontation", "Over-analyzes people issues"],
    growthAreas: ["Assertiveness", "Quick decision-making", "Comfort with conflict"],
    communicationStyle: "Thoughtful and considerate, balances facts with emotional awareness", 
    decisionMakingStyle: "Careful and inclusive, considers both data and impact on people",
    leadershipPhilosophy: "Lead through systematic care and attention to both results and relationships"
  },
  "S/E": {
    type: "S/E",
    primary: "south",
    secondary: "east",
    name: "Methodical Supporter",
    traits: ["People-focused", "Organized", "Dependable", "Patient"],
    strengths: ["Team building", "Conflict resolution", "Steady progress"],
    challenges: ["May avoid tough decisions", "Can be indecisive", "Slow to change"],
    naturalTendencies: ["Builds consensus", "Supports team members", "Maintains stability"],
    stressResponses: ["Becomes withdrawn", "Avoids confrontation", "Over-accommodates"],
    growthAreas: ["Decisiveness", "Comfort with change", "Direct communication"],
    communicationStyle: "Empathetic and supportive, creates safe spaces for dialogue",
    decisionMakingStyle: "Consensus-building approach with careful consideration of people impact",
    leadershipPhilosophy: "Lead through empathy and methodical support to build strong, cohesive teams"
  },
  "S/W": {
    type: "S/W",
    primary: "south",
    secondary: "west",
    name: "Collaborative Innovator",
    traits: ["People-focused", "Creative", "Flexible", "Empathetic"],
    strengths: ["Team collaboration", "Creative problem-solving", "Cultural sensitivity"],
    challenges: ["May lack structure", "Can be indecisive", "Avoids conflict"],
    naturalTendencies: ["Facilitates collaboration", "Encourages creativity", "Adapts to team needs"],
    stressResponses: ["Becomes people-pleasing", "Avoids difficult decisions", "Seeks harmony over results"],
    growthAreas: ["Structure and planning", "Decisive leadership", "Performance accountability"],
    communicationStyle: "Warm and inclusive, encourages participation and creative thinking",
    decisionMakingStyle: "Collaborative and creative, seeks input from diverse perspectives",
    leadershipPhilosophy: "Lead through inclusive collaboration and creative problem-solving"
  },
  "W/S": {
    type: "W/S",
    primary: "west",
    secondary: "south",
    name: "Adaptive Facilitator",
    traits: ["Creative", "People-focused", "Flexible", "Innovative"],
    strengths: ["Change facilitation", "Team engagement", "Creative solutions"],
    challenges: ["May lack follow-through", "Can be unfocused", "Avoids structure"],
    naturalTendencies: ["Adapts to situations", "Engages team creatively", "Explores possibilities"],
    stressResponses: ["Becomes scattered", "Avoids routine tasks", "Over-accommodates"],
    growthAreas: ["Focus and prioritization", "Systematic execution", "Results orientation"],
    communicationStyle: "Engaging and adaptive, tailors approach to individual and team needs",
    decisionMakingStyle: "Flexible and people-centered, adapts decisions based on team input",
    leadershipPhilosophy: "Lead through adaptive facilitation and creative engagement of diverse perspectives"
  }
};

export default function StarCompassAssessment({ onComplete, onCancel }: StarCompassAssessmentProps) {
  const queryClient = useQueryClient();
  const [step, setStep] = useState<'intro' | 'userInfo' | 'situation' | 'questions' | 'results'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [userInfo, setUserInfo] = useState<UserInfo>({
    firstName: '',
    lastName: '',
    email: '',
    currentSituation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedProgress, setSavedProgress] = useState<any>(null);
  const [showReviewMode, setShowReviewMode] = useState(false);
  
  // Save progress to localStorage
  useEffect(() => {
    const progressData = {
      step,
      currentQuestion,
      answers,
      userInfo,
      timestamp: Date.now()
    };
    localStorage.setItem('leadership-assessment-progress', JSON.stringify(progressData));
  }, [step, currentQuestion, answers, userInfo]);
  
  // Load saved progress on mount
  useEffect(() => {
    const saved = localStorage.getItem('leadership-assessment-progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Only restore if less than 24 hours old
      if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
        setSavedProgress(parsed);
      }
    }
  }, []);

  const createLeadershipProfileMutation = useMutation({
    mutationFn: async (profileData: any) => {
      return apiRequest("/api/profile/leadership", {
        method: "POST",
        body: JSON.stringify(profileData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
      onComplete();
    },
  });

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateProfile = () => {
    const directionCounts = { north: 0, east: 0, south: 0, west: 0 };
    
    Object.values(answers).forEach(answer => {
      const quadrant = answer.split('.')[0];
      const direction = quadrant === '1' ? 'north' : quadrant === '2' ? 'east' : quadrant === '3' ? 'south' : 'west';
      directionCounts[direction]++;
    });

    const sortedDirections = Object.entries(directionCounts)
      .sort(([,a], [,b]) => b - a)
      .map(([direction]) => direction);

    const primary = sortedDirections[0];
    const secondary = sortedDirections[1];
    
    const profileKey = `${primary.charAt(0).toUpperCase()}/${secondary.charAt(0).toUpperCase()}` as keyof typeof directionProfiles;
    return directionProfiles[profileKey] || directionProfiles["N/E"];
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const profile = calculateProfile();
      
      await createLeadershipProfileMutation.mutateAsync({
        profileType: profile.type,
        primaryDirection: profile.primary,
        secondaryDirection: profile.secondary,
        traits: profile.traits,
        strengths: profile.strengths,
        challenges: profile.challenges,
        naturalTendencies: profile.naturalTendencies,
        stressResponses: profile.stressResponses,
        growthAreas: profile.growthAreas,
        communicationStyle: profile.communicationStyle,
        decisionMakingStyle: profile.decisionMakingStyle,
        leadershipPhilosophy: profile.leadershipPhilosophy,
        overallImpact: `Based on your current challenging situation (${userInfo.currentSituation.substring(0, 50)}...), you demonstrate ${profile.name} tendencies. Remember that leadership is adaptive - while this represents your current approach, you have the capacity to grow and adapt to meet each unique challenge fairly and effectively.`
      });
    } catch (error) {
      console.error("Error creating leadership profile:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const question = assessmentQuestions[currentQuestion];

  const renderIntroStep = () => (
    <CardContent className="space-y-6">
      <div className="text-center space-y-4">
        <Star className="h-16 w-16 text-orange-400 mx-auto" />
        <div>
          <h2 className="text-2xl font-bold text-gray-100 mb-2">STAR Compass</h2>
          <p className="text-lg text-orange-300 font-medium mb-4">
            You are never just one thing. You are a full human being that grows and changes, and that is the beauty of being us.
          </p>
          <p className="text-gray-300 mb-4">
            Leadership is fluid and adaptive. While you may have inclinations, leaders <em>must always grow and adapt</em> to meet each unique challenge fairly and adaptively.
          </p>
        </div>
      </div>
      
      <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
        <h3 className="font-semibold text-orange-300 mb-2">Purpose:</h3>
        <p className="text-gray-300 text-sm mb-3">
          The STAR Compass is a tool to help ground you in the current moment. Think about your current challenging situation and then take this assessment to:
        </p>
        <ol className="text-gray-300 text-sm space-y-1 ml-4">
          <li>1. <strong>Identify what direction you are currently leading,</strong></li>
          <li>2. <strong>Describe your dominant and subdominant work styles at the moment, and</strong></li>
          <li>3. <strong>Support your reflection on your growth areas and next steps in your leadership journey.</strong></li>
        </ol>
      </div>
      
      {savedProgress && (
        <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-orange-300 mb-1">Previous Assessment Found</h4>
              <p className="text-xs text-gray-300 mb-3">
                You have an unfinished assessment from {new Date(savedProgress.timestamp).toLocaleDateString()}. 
                You were on question {savedProgress.currentQuestion + 1} of {assessmentQuestions.length}.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setStep(savedProgress.step);
                    setCurrentQuestion(savedProgress.currentQuestion);
                    setAnswers(savedProgress.answers);
                    setUserInfo(savedProgress.userInfo);
                    setSavedProgress(null);
                  }}
                  className="text-xs bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded transition-colors"
                >
                  Continue Previous
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem('leadership-assessment-progress');
                    setSavedProgress(null);
                  }}
                  className="text-xs text-gray-400 hover:text-gray-300 px-3 py-1 rounded transition-colors"
                >
                  Start Fresh
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex justify-center">
        <Button onClick={() => setStep('userInfo')} className="themed-btn">
          {savedProgress ? 'Start New Assessment' : 'Begin Assessment'}
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </CardContent>
  );

  const renderUserInfoStep = () => (
    <CardContent className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-100 mb-4">Your Information</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="firstName" className="text-gray-300">First Name *</Label>
            <Input
              id="firstName"
              value={userInfo.firstName}
              onChange={(e) => setUserInfo(prev => ({ ...prev, firstName: e.target.value }))}
              className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="lastName" className="text-gray-300">Last Name *</Label>
            <Input
              id="lastName"
              value={userInfo.lastName}
              onChange={(e) => setUserInfo(prev => ({ ...prev, lastName: e.target.value }))}
              className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-gray-300">Email *</Label>
            <Input
              id="email"
              type="email"
              value={userInfo.email}
              onChange={(e) => setUserInfo(prev => ({ ...prev, email: e.target.value }))}
              className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
              required
            />
          </div>
        </div>
      </div>
      
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('intro')} className="text-gray-300 border-gray-600">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setStep('situation')} 
          className="themed-btn"
          disabled={!userInfo.firstName || !userInfo.lastName || !userInfo.email}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </CardContent>
  );

  const renderSituationStep = () => (
    <CardContent className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-100 mb-4">Current Challenging Situation</h3>
        <p className="text-gray-300 text-sm mb-4">
          Think about a current challenging leadership situation you're facing. Describe it briefly to help ground your responses in the present moment.
        </p>
        <Textarea
          value={userInfo.currentSituation}
          onChange={(e) => setUserInfo(prev => ({ ...prev, currentSituation: e.target.value }))}
          placeholder="Describe your current challenging leadership situation..."
          className="bg-gray-700 border-gray-600 text-gray-300 min-h-[100px]"
        />
      </div>
      
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('userInfo')} className="text-gray-300 border-gray-600">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setStep('questions')} 
          className="themed-btn"
          disabled={!userInfo.currentSituation.trim()}
        >
          Start Questions
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </CardContent>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-orange-700 bg-gradient-to-b from-orange-900/30 to-gray-900">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-orange-400 flex items-center gap-2">
                <Star className="h-6 w-6" />
                STAR Compass Assessment
              </CardTitle>
              <Button variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-gray-300">
                ×
              </Button>
            </div>
            
            {step === 'questions' && (
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">
                  Think about your current challenging situation as you answer these questions.
                </p>
                <Progress value={(currentQuestion / assessmentQuestions.length) * 100} className="h-2" />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    Question {currentQuestion + 1} of {assessmentQuestions.length} • {Math.round(((currentQuestion + 1) / assessmentQuestions.length) * 100)}% Complete
                  </p>
                  <div className="flex items-center gap-2">
                    {currentQuestion > 0 && (
                      <button
                        onClick={() => setShowReviewMode(!showReviewMode)}
                        className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors"
                      >
                        <Eye className="w-3 h-3" />
                        {showReviewMode ? 'Hide' : 'Review'} Answers
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardHeader>

          {step === 'intro' && renderIntroStep()}
          {step === 'userInfo' && renderUserInfoStep()}
          {step === 'situation' && renderSituationStep()}
          
          {step === 'questions' && (
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-200 mb-4">
                    {question.question}
                  </h3>
                  
                  <RadioGroup
                    value={answers[question.id] || ""}
                    onValueChange={(value) => handleAnswerChange(question.id, value)}
                    className="space-y-3"
                  >
                    {question.options.map((option) => {
                      const directionColors = {
                        north: 'text-red-400 border-red-400',
                        east: 'text-blue-400 border-blue-400', 
                        south: 'text-green-400 border-green-400',
                        west: 'text-yellow-400 border-yellow-400'
                      };
                      const directionIcons = {
                        north: Compass,
                        east: Target,
                        south: Heart,
                        west: Lightbulb
                      };
                      const directionTooltips = {
                        north: 'Visionary & Goal-Driven: Focuses on long-term vision and ambitious outcomes',
                        east: 'Analytical & Systematic: Emphasizes data, planning, and structured execution',
                        south: 'People-Focused & Collaborative: Prioritizes relationships and team harmony',
                        west: 'Creative & Adaptive: Values innovation, flexibility, and new possibilities'
                      };
                      const IconComponent = directionIcons[option.direction];
                      
                      return (
                        <div key={option.value} className="flex items-start space-x-3 group">
                          <RadioGroupItem
                            value={option.value}
                            id={option.value}
                            className={`mt-1 ${directionColors[option.direction]}`}
                          />
                          <div className="flex items-start gap-2 flex-1">
                            <div className="flex items-center gap-2 mt-0.5">
                              <IconComponent className={`w-4 h-4 ${directionColors[option.direction].split(' ')[0]}`} />
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <HelpCircle className="w-3 h-3 text-gray-500 hover:text-gray-400 cursor-help" />
                                </TooltipTrigger>
                                <TooltipContent side="right" className="max-w-xs">
                                  <p className="text-sm">
                                    <strong className="capitalize">{option.direction}</strong>: {directionTooltips[option.direction]}
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <Label
                              htmlFor={option.value}
                              className="text-gray-300 leading-relaxed cursor-pointer flex-1 group-hover:text-gray-200 transition-colors"
                            >
                              {option.text}
                            </Label>
                          </div>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </div>
                
                {/* Answer Review Panel */}
                {showReviewMode && currentQuestion > 0 && (
                  <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-orange-400">Previous Answers</h4>
                      <button
                        onClick={() => setShowReviewMode(false)}
                        className="text-gray-400 hover:text-gray-300 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {assessmentQuestions.slice(0, currentQuestion).map((q, index) => {
                        const answer = answers[q.id];
                        const selectedOption = answer ? q.options.find(opt => opt.value === answer) : null;
                        return (
                          <div key={q.id} className="text-xs p-2 bg-slate-700/30 rounded border border-slate-600">
                            <div className="font-medium text-gray-300 mb-1">Q{index + 1}: {q.question.substring(0, 50)}...</div>
                            {selectedOption ? (
                              <div className="text-gray-400 flex items-center gap-1">
                                <span className={`w-2 h-2 rounded-full ${
                                  selectedOption.direction === 'north' ? 'bg-red-400' :
                                  selectedOption.direction === 'east' ? 'bg-blue-400' :
                                  selectedOption.direction === 'south' ? 'bg-green-400' :
                                  'bg-yellow-400'
                                }`}></span>
                                {selectedOption.text.substring(0, 60)}...
                                <button
                                  onClick={() => {
                                    setCurrentQuestion(index);
                                    setShowReviewMode(false);
                                  }}
                                  className="ml-auto text-orange-400 hover:text-orange-300"
                                >
                                  Edit
                                </button>
                              </div>
                            ) : (
                              <div className="text-gray-500">Not answered</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    disabled={currentQuestion === 0}
                    className="text-gray-300 border-gray-600"
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  
                  {currentQuestion === assessmentQuestions.length - 1 ? (
                    <Button
                      onClick={handleSubmit}
                      disabled={!answers[question.id] || isSubmitting}
                      className="themed-btn"
                    >
                      {isSubmitting ? (
                        "Creating Your Profile..."
                      ) : (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Complete Assessment
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setCurrentQuestion(currentQuestion + 1)}
                      disabled={!answers[question.id]}
                      className="themed-btn"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}