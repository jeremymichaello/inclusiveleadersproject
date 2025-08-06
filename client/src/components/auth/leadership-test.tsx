import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Loader2, Star, ArrowRight, ArrowLeft } from "lucide-react";

interface LeadershipQuestion {
  id: number;
  question: string;
  options: {
    value: string;
    text: string;
    weight: number;
  }[];
}

interface LeadershipTestProps {
  onComplete: (responses: Record<number, string>) => void;
  loading: boolean;
  error: string;
}

export function LeadershipTest({ onComplete, loading, error }: LeadershipTestProps) {
  const [questions, setQuestions] = useState<LeadershipQuestion[]>([]);
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loadingQuestions, setLoadingQuestions] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("/api/leadership-test/questions");
        const data = await response.json();
        setQuestions(data.questions);
      } catch (error) {
        console.error("Failed to load questions:", error);
      } finally {
        setLoadingQuestions(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleResponseChange = (questionId: number, value: string) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const canGoNext = responses[questions[currentQuestion]?.id];
  const canGoPrevious = currentQuestion > 0;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const allAnswered = questions.every(q => responses[q.id]);
  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (isLastQuestion && allAnswered) {
      onComplete(responses);
    } else if (canGoNext) {
      setCurrentQuestion(prev => Math.min(prev + 1, questions.length - 1));
    }
  };

  const handlePrevious = () => {
    if (canGoPrevious) {
      setCurrentQuestion(prev => Math.max(prev - 1, 0));
    }
  };

  if (loadingQuestions) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p>Loading Leadership Assessment...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!questions.length) {
    return (
      <Card>
        <CardContent className="py-12">
          <Alert variant="destructive">
            <AlertDescription>
              Failed to load leadership assessment questions. Please refresh and try again.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <Card className="w-full">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Star className="h-8 w-8 text-yellow-500 mr-2" />
          <CardTitle className="text-2xl font-bold">STAR Compass Leadership Assessment</CardTitle>
        </div>
        <CardDescription>
          Complete this assessment to discover your leadership profile and activate your account.
          This will help us tailor your learning experience to your unique leadership style.
        </CardDescription>
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="w-full" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold leading-relaxed">
            {currentQ.question}
          </h3>

          <RadioGroup
            value={responses[currentQ.id] || ""}
            onValueChange={(value) => handleResponseChange(currentQ.id, value)}
            className="space-y-3"
          >
            {currentQ.options.map((option) => (
              <div key={option.value} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                <RadioGroupItem 
                  value={option.value} 
                  id={`${currentQ.id}-${option.value}`}
                  className="mt-0.5"
                />
                <Label 
                  htmlFor={`${currentQ.id}-${option.value}`}
                  className="text-sm leading-relaxed cursor-pointer flex-1"
                >
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="flex justify-between pt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={!canGoPrevious || loading}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canGoNext || loading}
            className={isLastQuestion && allAnswered ? "bg-green-600 hover:bg-green-700" : ""}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLastQuestion && allAnswered ? (
              <>
                Complete Assessment
                <Star className="h-4 w-4 ml-2" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        <div className="text-center text-sm text-gray-500 pt-4">
          <p>Your responses help us understand your natural leadership tendencies.</p>
          <p>There are no right or wrong answers - just be authentic to yourself.</p>
        </div>
      </CardContent>
    </Card>
  );
}