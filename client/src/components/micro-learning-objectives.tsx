import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Brain,
  Star,
  Trophy,
  ArrowRight
} from "lucide-react";

interface MicroLearningObjectivesProps {
  moduleId: string;
  unitId: string;
}

interface LearningObjective {
  id: string;
  title: string;
  description: string;
  estimatedTime: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'knowledge' | 'skill' | 'application';
  completed: boolean;
  progress: number;
  prerequisites?: string[];
  competencyArea: string;
}

interface MicroActivity {
  id: string;
  objectiveId: string;
  title: string;
  type: 'reading' | 'video' | 'exercise' | 'reflection' | 'discussion';
  duration: number;
  completed: boolean;
}

export default function MicroLearningObjectives({ moduleId, unitId }: MicroLearningObjectivesProps) {
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null);

  // Mock data - would come from backend based on module
  const learningObjectives: LearningObjective[] = [
    {
      id: 'obj1',
      title: 'Recognize Personal Emotional Triggers',
      description: 'Identify specific situations, people, or events that consistently trigger strong emotional responses',
      estimatedTime: 15,
      difficulty: 'easy',
      type: 'knowledge',
      completed: true,
      progress: 100,
      competencyArea: 'Self-Awareness'
    },
    {
      id: 'obj2',
      title: 'Practice Emotional Labeling',
      description: 'Accurately name and categorize emotions as they arise throughout the day',
      estimatedTime: 20,
      difficulty: 'medium',
      type: 'skill',
      completed: false,
      progress: 60,
      prerequisites: ['obj1'],
      competencyArea: 'Self-Awareness'
    },
    {
      id: 'obj3',
      title: 'Apply Pause-and-Reflect Technique',
      description: 'Use structured reflection to respond rather than react in challenging situations',
      estimatedTime: 25,
      difficulty: 'hard',
      type: 'application',
      completed: false,
      progress: 30,
      prerequisites: ['obj1', 'obj2'],
      competencyArea: 'Emotional Regulation'
    },
    {
      id: 'obj4',
      title: 'Demonstrate Active Listening',
      description: 'Show understanding through paraphrasing, questioning, and non-verbal cues',
      estimatedTime: 30,
      difficulty: 'medium',
      type: 'skill',
      completed: false,
      progress: 0,
      competencyArea: 'Communication'
    }
  ];

  const microActivities: MicroActivity[] = [
    {
      id: 'act1',
      objectiveId: 'obj2',
      title: 'Emotion Journal Setup',
      type: 'exercise',
      duration: 5,
      completed: true
    },
    {
      id: 'act2',
      objectiveId: 'obj2',
      title: 'Emotion Wheel Exercise',
      type: 'exercise',
      duration: 10,
      completed: true
    },
    {
      id: 'act3',
      objectiveId: 'obj2',
      title: 'Real-time Emotion Check-ins',
      type: 'reflection',
      duration: 5,
      completed: false
    }
  ];

  const getDifficultyColor = (difficulty: LearningObjective['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/20';
      case 'hard': return 'text-red-400 bg-red-400/20';
    }
  };

  const getTypeIcon = (type: LearningObjective['type']) => {
    switch (type) {
      case 'knowledge': return BookOpen;
      case 'skill': return Brain;
      case 'application': return Target;
    }
  };

  const getActivityIcon = (type: MicroActivity['type']) => {
    switch (type) {
      case 'reading': return BookOpen;
      case 'video': return Clock;
      case 'exercise': return Brain;
      case 'reflection': return Target;
      case 'discussion': return ArrowRight;
    }
  };

  const getActivitiesForObjective = (objectiveId: string) => {
    return microActivities.filter(activity => activity.objectiveId === objectiveId);
  };

  const calculateObjectiveProgress = (objective: LearningObjective) => {
    const activities = getActivitiesForObjective(objective.id);
    if (activities.length === 0) return objective.progress;
    
    const completedActivities = activities.filter(a => a.completed).length;
    return (completedActivities / activities.length) * 100;
  };

  return (
    <div className="space-y-6" role="region" aria-labelledby="micro-objectives-heading">
      <div className="mb-6">
        <h3 id="micro-objectives-heading" className="font-serif text-2xl font-bold gradient-text mb-2">
          Learning Objectives & Micro-Activities
        </h3>
        <p className="text-gray-300">
          Break down complex skills into manageable, trackable micro-learning components.
        </p>
      </div>

      <div className="grid gap-4">
        {learningObjectives.map((objective) => {
          const Icon = getTypeIcon(objective.type);
          const activities = getActivitiesForObjective(objective.id);
          const actualProgress = calculateObjectiveProgress(objective);
          const isExpanded = selectedObjective === objective.id;
          
          return (
            <Card 
              key={objective.id} 
              className={`skill-card transition-all duration-300 ${
                isExpanded ? 'border-orange-400/40' : ''
              }`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`p-2 rounded-lg ${getDifficultyColor(objective.difficulty)}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg flex items-center gap-2">
                        {objective.title}
                        {objective.completed && (
                          <CheckCircle2 className="h-5 w-5 text-green-400" aria-label="Completed" />
                        )}
                      </CardTitle>
                      <p className="text-gray-400 text-sm mt-1">{objective.description}</p>
                      
                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <span className={`px-2 py-1 rounded ${getDifficultyColor(objective.difficulty)} text-xs font-medium`}>
                          {objective.difficulty}
                        </span>
                        <span className="text-gray-400 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {objective.estimatedTime}min
                        </span>
                        <span className="text-blue-400">{objective.competencyArea}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-orange-400 mb-1">
                      {Math.round(actualProgress)}%
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedObjective(isExpanded ? null : objective.id)}
                      className="text-gray-400 hover:text-orange-400"
                      aria-expanded={isExpanded}
                      aria-controls={`objective-details-${objective.id}`}
                    >
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </Button>
                  </div>
                </div>
                
                <div className="mt-4">
                  <Progress value={actualProgress} className="progress-enhanced" />
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent 
                  id={`objective-details-${objective.id}`}
                  className="border-t border-gray-700 pt-4"
                >
                  {objective.prerequisites && objective.prerequisites.length > 0 && (
                    <div className="mb-4 p-3 bg-blue-900/20 border border-blue-700/30 rounded-lg">
                      <h4 className="text-blue-400 font-medium text-sm mb-2">Prerequisites</h4>
                      <ul className="text-gray-300 text-xs space-y-1">
                        {objective.prerequisites.map(prereq => {
                          const prereqObjective = learningObjectives.find(obj => obj.id === prereq);
                          return (
                            <li key={prereq} className="flex items-center gap-2">
                              <CheckCircle2 className="h-3 w-3 text-green-400" />
                              {prereqObjective?.title}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-4">
                    <h4 className="font-semibold text-orange-400 flex items-center gap-2">
                      <Brain className="h-4 w-4" />
                      Micro-Activities ({activities.length})
                    </h4>
                    
                    {activities.length === 0 ? (
                      <p className="text-gray-400 text-sm italic">
                        No specific activities defined. Continue with module content.
                      </p>
                    ) : (
                      <div className="grid gap-3">
                        {activities.map((activity) => {
                          const ActivityIcon = getActivityIcon(activity.type);
                          return (
                            <div 
                              key={activity.id}
                              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                                activity.completed 
                                  ? 'bg-green-900/20 border border-green-700/30' 
                                  : 'bg-gray-800/30 border border-gray-700/50 hover:border-gray-600'
                              }`}
                            >
                              <div className={`p-2 rounded ${
                                activity.completed ? 'bg-green-600' : 'bg-gray-600'
                              }`}>
                                <ActivityIcon className="h-3 w-3 text-white" />
                              </div>
                              
                              <div className="flex-1">
                                <h5 className={`font-medium ${
                                  activity.completed ? 'text-green-200' : 'text-white'
                                }`}>
                                  {activity.title}
                                </h5>
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                  <span className="capitalize">{activity.type}</span>
                                  <span>•</span>
                                  <span>{activity.duration}min</span>
                                </div>
                              </div>
                              
                              {activity.completed ? (
                                <CheckCircle2 className="h-5 w-5 text-green-400" />
                              ) : (
                                <Button 
                                  size="sm" 
                                  className="themed-btn text-xs px-3 py-1"
                                  onClick={() => {
                                    // Handle activity start
                                    console.log('Starting activity:', activity.id);
                                  }}
                                >
                                  Start
                                </Button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-400">
                        Learning Type: <span className="text-white capitalize">{objective.type}</span>
                      </div>
                      <Button 
                        className="themed-btn"
                        disabled={objective.completed}
                        onClick={() => {
                          // Handle objective completion
                          console.log('Completing objective:', objective.id);
                        }}
                      >
                        {objective.completed ? (
                          <>
                            <Trophy className="h-4 w-4 mr-2" />
                            Completed
                          </>
                        ) : (
                          <>
                            <Target className="h-4 w-4 mr-2" />
                            Mark Complete
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Progress Summary */}
      <Card className="content-card border-purple-400/20">
        <CardHeader>
          <CardTitle className="text-purple-400 flex items-center gap-2">
            <Star className="h-5 w-5" />
            Learning Progress Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {learningObjectives.filter(obj => obj.completed).length}
              </div>
              <p className="text-gray-300 text-sm">Objectives Completed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {Math.round(learningObjectives.reduce((acc, obj) => acc + calculateObjectiveProgress(obj), 0) / learningObjectives.length)}%
              </div>
              <p className="text-gray-300 text-sm">Overall Progress</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {learningObjectives.reduce((acc, obj) => acc + obj.estimatedTime, 0)}
              </div>
              <p className="text-gray-300 text-sm">Total Learning Time (min)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}