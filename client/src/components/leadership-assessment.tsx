import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Compass, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";

interface LeadershipAssessmentProps {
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

const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: "decision-making",
    question: "In most situations when making important team decisions, you're more likely to:",
    options: [
      { value: "north-1", text: "Focus on long-term vision and inspiring others toward the goal", direction: "north" },
      { value: "east-1", text: "Analyze data thoroughly and create detailed action plans", direction: "east" },
      { value: "south-1", text: "Consider how the decision affects team relationships and morale", direction: "south" },
      { value: "west-1", text: "Encourage brainstorming and explore creative alternatives", direction: "west" }
    ]
  },
  {
    id: "conflict-resolution",
    question: "When team conflict arises, you typically lean toward:",
    options: [
      { value: "north-2", text: "Address it directly and maintain focus on objectives", direction: "north" },
      { value: "east-2", text: "Gather facts and create a systematic resolution process", direction: "east" },
      { value: "south-2", text: "Listen to all perspectives and find common ground", direction: "south" },
      { value: "west-2", text: "Facilitate discussion to uncover innovative solutions", direction: "west" }
    ]
  },
  {
    id: "communication-style",
    question: "In team meetings, you tend to:",
    options: [
      { value: "north-3", text: "Drive the agenda and keep discussions focused on outcomes", direction: "north" },
      { value: "east-3", text: "Present structured information and ask clarifying questions", direction: "east" },
      { value: "south-3", text: "Ensure everyone feels heard and comfortable participating", direction: "south" },
      { value: "west-3", text: "Encourage open dialogue and think outside the box", direction: "west" }
    ]
  },
  {
    id: "stress-response",
    question: "Under pressure, you typically:",
    options: [
      { value: "north-4", text: "Take charge and push through obstacles with determination", direction: "north" },
      { value: "east-4", text: "Create detailed plans and break problems into manageable steps", direction: "east" },
      { value: "south-4", text: "Seek support from others and maintain team cohesion", direction: "south" },
      { value: "west-4", text: "Step back to see the bigger picture and explore alternatives", direction: "west" }
    ]
  },
  {
    id: "motivation",
    question: "What motivates you most as a leader?",
    options: [
      { value: "north-5", text: "Achieving ambitious goals and driving meaningful change", direction: "north" },
      { value: "east-5", text: "Building efficient systems and delivering quality results", direction: "east" },
      { value: "south-5", text: "Developing people and creating inclusive environments", direction: "south" },
      { value: "west-5", text: "Fostering innovation and exploring new possibilities", direction: "west" }
    ]
  },
  {
    id: "planning-approach",
    question: "When planning a new project, you prefer to:",
    options: [
      { value: "north-6", text: "Set the vision and delegate detailed planning to others", direction: "north" },
      { value: "east-6", text: "Create comprehensive timelines and resource allocation plans", direction: "east" },
      { value: "south-6", text: "Involve the team in collaborative planning sessions", direction: "south" },
      { value: "west-6", text: "Keep plans flexible to allow for creative adaptation", direction: "west" }
    ]
  },
  {
    id: "feedback-style",
    question: "When giving feedback to team members, you:",
    options: [
      { value: "north-7", text: "Are direct and focus on performance outcomes", direction: "north" },  
      { value: "east-7", text: "Provide specific examples and actionable improvement steps", direction: "east" },
      { value: "south-7", text: "Consider their feelings and frame feedback constructively", direction: "south" },
      { value: "west-7", text: "Encourage them to explore different approaches", direction: "west" }
    ]
  },
  {
    id: "team-building",
    question: "To build team effectiveness, you emphasize:",
    options: [
      { value: "north-8", text: "Clear roles, accountability, and results orientation", direction: "north" },
      { value: "east-8", text: "Processes, standards, and continuous improvement", direction: "east" },
      { value: "south-8", text: "Trust, collaboration, and mutual support", direction: "south" },
      { value: "west-8", text: "Creativity, adaptability, and diverse perspectives", direction: "west" }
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
    naturalTendencies: ["Supports team development", "Builds consensus", "Maintains stability"],
    stressResponses: ["Becomes withdrawn", "Avoids difficult conversations", "Over-accommodates"],
    growthAreas: ["Assertive leadership", "Speed of decision-making", "Comfort with change"],
    communicationStyle: "Warm and systematic, emphasizes collaboration and clear processes",
    decisionMakingStyle: "Consensus-building with structured analysis, prioritizes team harmony",
    leadershipPhilosophy: "Lead through supportive structure and systematic attention to team needs"
  },
  "S/W": {
    type: "S/W", 
    primary: "south",
    secondary: "west",
    name: "Collaborative Facilitator",
    traits: ["Empathetic", "Adaptable", "Inclusive", "Creative"],
    strengths: ["Team harmony", "Facilitation", "Inclusive innovation"],
    challenges: ["May lack direction", "Can be indecisive", "Avoids confrontation"],  
    naturalTendencies: ["Facilitates collaboration", "Seeks win-win solutions", "Values diversity"],
    stressResponses: ["Becomes people-pleasing", "Avoids decisions", "Seeks consensus at all costs"],
    growthAreas: ["Decisiveness", "Goal focus", "Comfort with conflict"],
    communicationStyle: "Inclusive and creative, encourages participation and diverse perspectives",
    decisionMakingStyle: "Collaborative and adaptive, seeks input and creative alternatives",
    leadershipPhilosophy: "Lead through inclusive collaboration and creative problem-solving"
  },
  "W/S": {
    type: "W/S",
    primary: "west", 
    secondary: "south",
    name: "Inclusive Innovator",
    traits: ["Creative", "Empathetic", "Flexible", "Inspiring"],
    strengths: ["Innovation facilitation", "Inclusive leadership", "Change management"],
    challenges: ["May lack focus", "Can be unrealistic", "Difficulty with tough decisions"],
    naturalTendencies: ["Generates inclusive solutions", "Adapts to team needs", "Seeks creative harmony"],
    stressResponses: ["Becomes scattered", "Avoids conflict", "Over-accommodates differences"],
    growthAreas: ["Focus and prioritization", "Decisive action", "Results orientation"],
    communicationStyle: "Creative and empathetic, fosters innovation while ensuring inclusion",
    decisionMakingStyle: "Creative and people-centered, balances innovation with team harmony", 
    leadershipPhilosophy: "Lead through creative inclusion and innovative collaboration"
  }
};

export default function LeadershipAssessment({ onComplete, onCancel }: LeadershipAssessmentProps) {
  const queryClient = useQueryClient();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createLeadershipProfileMutation = useMutation({
    mutationFn: (profileData: any) => apiRequest("POST", "/api/profile/leadership", profileData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile/leadership"] });
      onComplete();
    },
  });

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [assessmentQuestions[currentQuestion].id]: value
    }));
  };

  const goToNext = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateProfile = () => {
    const directionScores = { north: 0, east: 0, south: 0, west: 0 };
    
    Object.values(answers).forEach(answer => {
      const question = assessmentQuestions.find(q => 
        q.options.some(opt => opt.value === answer)
      );
      const option = question?.options.find(opt => opt.value === answer);
      if (option) {
        directionScores[option.direction]++;
      }
    });

    // Find primary and secondary directions
    const sortedDirections = Object.entries(directionScores)
      .sort(([,a], [,b]) => b - a);
    
    const primary = sortedDirections[0][0];
    const secondary = sortedDirections[1][0];
    
    // Create profile type key
    const profileTypeKey = `${primary.charAt(0).toUpperCase()}/${secondary.charAt(0).toUpperCase()}` as keyof typeof directionProfiles;
    const profile = directionProfiles[profileTypeKey];

    return profile;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const profile = calculateProfile();
    
    try {
      await createLeadershipProfileMutation.mutateAsync({
        profileType: profile.type,
        primaryDirection: profile.primary,
        secondaryDirection: profile.secondary,
        traits: profile.traits,
        strengths: profile.strengths,
        challenges: profile.challenges,
        decisionMakingStyle: profile.decisionMakingStyle,
        overallImpact: `Your primary leadership tendency is ${profile.name}. However, remember that effective leadership is contextual - while you naturally ${profile.leadershipPhilosophy.toLowerCase()}, you can and should adapt your approach based on situational needs. In some moments you may lean more toward other compass directions. Your natural ${profile.communicationStyle.toLowerCase()} is a strength, but developing flexibility in ${profile.growthAreas.join(', ').toLowerCase()} will help you navigate diverse leadership challenges with greater effectiveness.`
      });
    } catch (error) {
      console.error("Error creating leadership profile:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100;
  const currentAnswer = answers[assessmentQuestions[currentQuestion].id];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-purple-700 bg-gradient-to-b from-purple-900/50 to-gray-900">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <Compass className="h-6 w-6" />
                Leadership Compass Assessment
              </CardTitle>
              <Button variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-gray-300">
                ✕
              </Button>
            </div>
            
            <div className="bg-purple-900/30 border border-purple-700/50 rounded-lg p-4 mt-4">
              <p className="text-purple-200 text-sm leading-relaxed">
                <strong>Remember:</strong> Leadership traits are contextual and adaptive. In one situation you might lean North-West (visionary and creative), while in another you could be South-East (supportive and systematic). This assessment identifies your <em>primary tendencies</em>, but great leaders flex between all directions based on what their team and situation need.
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-purple-400">{currentQuestion + 1} of {assessmentQuestions.length}</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-200 mb-4">
                {assessmentQuestions[currentQuestion].question}
              </h3>
              
              <RadioGroup value={currentAnswer || ""} onValueChange={handleAnswerChange}>
                <div className="space-y-3">
                  {assessmentQuestions[currentQuestion].options.map((option) => (
                    <div key={option.value} className="flex items-start space-x-3">
                      <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                      <Label 
                        htmlFor={option.value}
                        className="text-gray-300 leading-relaxed cursor-pointer flex-1"
                      >
                        {option.text}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={goToPrevious}
                disabled={currentQuestion === 0}
                className="text-gray-300 border-gray-600"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>

              {currentQuestion === assessmentQuestions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!currentAnswer || isSubmitting}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  {isSubmitting ? (
                    "Creating Profile..."
                  ) : (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Complete Assessment
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={goToNext}
                  disabled={!currentAnswer}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}