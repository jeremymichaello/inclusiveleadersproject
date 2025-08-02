import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  Star,
  Award,
  BarChart3,
  Lightbulb
} from "lucide-react";

interface SkillAssessmentProps {
  unitId: string;
  moduleId?: string;
  onComplete?: (results: SkillAssessmentResults) => void;
}

interface SkillAssessmentResults {
  overallScore: number;
  competencyScores: Record<string, number>;
  recommendations: string[];
  nextSteps: string[];
}

interface CompetencyArea {
  id: string;
  name: string;
  description: string;
  currentLevel: number;
  targetLevel: number;
  skills: Skill[];
}

interface Skill {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  assessmentQuestions: AssessmentQuestion[];
}

interface AssessmentQuestion {
  id: string;
  text: string;
  type: 'scale' | 'multiple-choice' | 'scenario';
  options?: string[];
  scenario?: string;
  weight: number;
}

export default function SkillAssessment({ unitId, moduleId, onComplete }: SkillAssessmentProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [currentAssessment, setCurrentAssessment] = useState<string | null>(null);
  const [assessmentResponses, setAssessmentResponses] = useState<Record<string, any>>({});
  const [results, setResults] = useState<SkillAssessmentResults | null>(null);

  // Mock competency areas based on unit
  const competencyAreas: CompetencyArea[] = [
    {
      id: "self-awareness",
      name: "Self-Awareness",
      description: "Understanding your own emotions, strengths, and areas for growth",
      currentLevel: 3,
      targetLevel: 5,
      skills: [
        {
          id: "emotional-recognition",
          name: "Emotional Recognition",
          level: 3,
          maxLevel: 5,
          assessmentQuestions: [
            {
              id: "eq1",
              text: "How well can you identify what you're feeling in the moment?",
              type: "scale",
              weight: 1
            },
            {
              id: "eq2",
              text: "A colleague seems frustrated during a meeting. What's your first response?",
              type: "scenario",
              scenario: "You notice a team member's body language has changed - they've crossed their arms and are avoiding eye contact.",
              options: [
                "Address it immediately in the meeting",
                "Wait and speak with them privately afterward",
                "Ignore it and continue with the agenda",
                "Ask the group if everything is okay"
              ],
              weight: 1.5
            }
          ]
        },
        {
          id: "values-clarity",
          name: "Values Clarity",
          level: 4,
          maxLevel: 5,
          assessmentQuestions: [
            {
              id: "vc1",
              text: "How clearly can you articulate your core values?",
              type: "scale",
              weight: 1
            }
          ]
        }
      ]
    },
    {
      id: "communication",
      name: "Communication",
      description: "Expressing ideas clearly and listening effectively",
      currentLevel: 4,
      targetLevel: 5,
      skills: [
        {
          id: "active-listening",
          name: "Active Listening",
          level: 4,
          maxLevel: 5,
          assessmentQuestions: [
            {
              id: "al1",
              text: "How often do you find yourself thinking about your response while someone is speaking?",
              type: "scale",
              weight: 1
            }
          ]
        }
      ]
    },
    {
      id: "empathy",
      name: "Empathy",
      description: "Understanding and sharing the feelings of others",
      currentLevel: 3,
      targetLevel: 5,
      skills: [
        {
          id: "perspective-taking",
          name: "Perspective Taking",
          level: 3,
          maxLevel: 5,
          assessmentQuestions: [
            {
              id: "pt1",
              text: "How easily can you see situations from another person's perspective?",
              type: "scale",
              weight: 1
            }
          ]
        }
      ]
    }
  ];

  const handleAssessmentResponse = (questionId: string, response: any) => {
    setAssessmentResponses(prev => ({
      ...prev,
      [questionId]: response
    }));
  };

  const calculateResults = (): SkillAssessmentResults => {
    const competencyScores: Record<string, number> = {};
    let totalScore = 0;
    let totalQuestions = 0;

    competencyAreas.forEach(area => {
      let areaScore = 0;
      let areaQuestions = 0;

      area.skills.forEach(skill => {
        skill.assessmentQuestions.forEach(question => {
          const response = assessmentResponses[question.id];
          if (response !== undefined) {
            let score = 0;
            if (question.type === 'scale') {
              score = (response / 5) * 100;
            } else if (question.type === 'multiple-choice' || question.type === 'scenario') {
              // Simplified scoring for demo
              score = response === 1 ? 85 : response === 0 ? 70 : 60;
            }
            areaScore += score * question.weight;
            areaQuestions += question.weight;
          }
        });
      });

      if (areaQuestions > 0) {
        competencyScores[area.id] = areaScore / areaQuestions;
        totalScore += areaScore;
        totalQuestions += areaQuestions;
      }
    });

    const overallScore = totalQuestions > 0 ? totalScore / totalQuestions : 0;

    const recommendations = [
      "Focus on developing emotional awareness through daily reflection",
      "Practice active listening in your next three meetings",
      "Seek feedback from trusted colleagues on your communication style",
      "Complete the NORTH unit modules on self-awareness"
    ];

    const nextSteps = [
      "Set up weekly self-reflection sessions",
      "Join the team discussion on empathetic leadership",
      "Complete the scenario-based practice exercises",
      "Schedule a mentoring session with a senior leader"
    ];

    return {
      overallScore,
      competencyScores,
      recommendations,
      nextSteps
    };
  };

  const completeAssessment = () => {
    const assessmentResults = calculateResults();
    setResults(assessmentResults);
    setActiveTab("results");
    onComplete?.(assessmentResults);
  };

  const renderScaleQuestion = (question: AssessmentQuestion) => (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-gray-400">
        <span>Strongly Disagree</span>
        <span>Strongly Agree</span>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map(value => (
          <button
            key={value}
            onClick={() => handleAssessmentResponse(question.id, value)}
            className={`w-12 h-12 rounded-full border-2 transition-all ${
              assessmentResponses[question.id] === value
                ? 'border-orange-400 bg-orange-400/20 text-orange-400'
                : 'border-gray-600 text-gray-400 hover:border-gray-500'
            }`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );

  const renderScenarioQuestion = (question: AssessmentQuestion) => (
    <div className="space-y-4">
      {question.scenario && (
        <div className="bg-gray-800/50 p-4 rounded-lg border-l-4 border-blue-400">
          <p className="text-blue-200 text-sm font-medium mb-2">Scenario:</p>
          <p className="text-gray-300">{question.scenario}</p>
        </div>
      )}
      <div className="grid gap-3">
        {question.options?.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAssessmentResponse(question.id, index)}
            className={`p-4 text-left rounded-lg border-2 transition-all ${
              assessmentResponses[question.id] === index
                ? 'border-orange-400 bg-orange-400/10 text-orange-200'
                : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-gray-500'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6" role="region" aria-labelledby="skill-assessment-heading">
      <div className="mb-6">
        <h2 id="skill-assessment-heading" className="font-serif text-3xl font-bold gradient-text mb-2">
          Leadership Competency Assessment
        </h2>
        <p className="text-gray-300">
          Evaluate your current skills and identify areas for targeted development.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="assessment" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Assessment
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2" disabled={!results}>
            <Target className="h-4 w-4" />
            Results
          </TabsTrigger>
          <TabsTrigger value="development" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Development
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competencyAreas.map((area) => (
              <Card key={area.id} className="skill-card interactive-element">
                <CardHeader className="pb-4">
                  <CardTitle className="text-orange-400 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    {area.name}
                  </CardTitle>
                  <p className="text-gray-400 text-sm">{area.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">Current Level</span>
                      <span className="text-orange-400 font-semibold">{area.currentLevel}/5</span>
                    </div>
                    <Progress value={(area.currentLevel / 5) * 100} className="progress-enhanced" />
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Target: {area.targetLevel}/5</span>
                      <span className="text-blue-400">
                        {area.skills.length} skill{area.skills.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assessment" className="space-y-6">
          {!currentAssessment ? (
            <Card className="content-card">
              <CardHeader>
                <CardTitle className="text-orange-400">Choose Assessment Area</CardTitle>
                <p className="text-gray-400">
                  Select a competency area to begin your personalized assessment.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {competencyAreas.map((area) => (
                    <button
                      key={area.id}
                      onClick={() => setCurrentAssessment(area.id)}
                      className="skill-card interactive-element text-left p-6 hover:scale-105"
                    >
                      <h3 className="font-semibold text-white mb-2">{area.name}</h3>
                      <p className="text-gray-400 text-sm mb-3">{area.description}</p>
                      <div className="flex items-center gap-2 text-orange-400">
                        <Brain className="h-4 w-4" />
                        <span className="text-sm">
                          {area.skills.reduce((acc, skill) => acc + skill.assessmentQuestions.length, 0)} questions
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="content-card">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  {competencyAreas.find(a => a.id === currentAssessment)?.name} Assessment
                </CardTitle>
                <p className="text-gray-400">
                  Answer each question honestly based on your current experience and behaviors.
                </p>
              </CardHeader>
              <CardContent className="space-y-8">
                {competencyAreas
                  .find(a => a.id === currentAssessment)
                  ?.skills.map((skill, skillIndex) => (
                    <div key={skill.id} className="space-y-6">
                      <div className="border-l-4 border-blue-400 pl-4">
                        <h3 className="font-semibold text-white text-lg">{skill.name}</h3>
                        <p className="text-gray-400 text-sm">Current level: {skill.level}/5</p>
                      </div>
                      
                      {skill.assessmentQuestions.map((question, qIndex) => (
                        <div key={question.id} className="bg-gray-800/30 p-6 rounded-lg">
                          <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-white text-sm font-bold">
                                {qIndex + 1}
                              </div>
                              <span className="text-sm text-gray-400 capitalize">{question.type}</span>
                            </div>
                            <h4 className="text-white font-medium">{question.text}</h4>
                          </div>
                          
                          {question.type === 'scale' && renderScaleQuestion(question)}
                          {question.type === 'scenario' && renderScenarioQuestion(question)}
                        </div>
                      ))}
                    </div>
                  ))}
                
                <div className="flex gap-4 pt-6">
                  <Button
                    onClick={() => setCurrentAssessment(null)}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Back to Overview
                  </Button>
                  <Button
                    onClick={completeAssessment}
                    className="themed-btn"
                    disabled={Object.keys(assessmentResponses).length === 0}
                  >
                    Complete Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {results && (
            <>
              <Card className="content-card border-green-400/20">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Assessment Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-green-400 mb-2">
                      {Math.round(results.overallScore)}%
                    </div>
                    <p className="text-gray-300">Overall Competency Score</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(results.competencyScores).map(([competencyId, score]) => {
                      const area = competencyAreas.find(a => a.id === competencyId);
                      return (
                        <div key={competencyId} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">{area?.name}</span>
                            <span className="text-white font-semibold">{Math.round(score)}%</span>
                          </div>
                          <Progress value={score} className="progress-enhanced" />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="content-card border-orange-400/20">
                  <CardHeader>
                    <CardTitle className="text-orange-400 flex items-center gap-2">
                      <Lightbulb className="h-5 w-5" />
                      Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-gray-800/30 rounded-lg">
                          <CheckCircle2 className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-300">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="content-card border-blue-400/20">
                  <CardHeader>
                    <CardTitle className="text-blue-400 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Next Steps
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.nextSteps.map((step, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-gray-800/30 rounded-lg">
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                            {index + 1}
                          </div>
                          <p className="text-gray-300">{step}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="development" className="space-y-6">
          <Card className="content-card border-purple-400/20">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Personalized Development Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {competencyAreas.map((area) => (
                  <div key={area.id} className="border-l-4 border-purple-400 pl-6">
                    <h3 className="font-semibold text-white mb-2">{area.name}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-purple-400 mb-2">Current Focus</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          {area.skills.map(skill => (
                            <li key={skill.id}>• {skill.name} (Level {skill.level})</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-purple-400 mb-2">Development Activities</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• Complete targeted module exercises</li>
                          <li>• Practice with peer feedback</li>
                          <li>• Real-world application challenges</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}