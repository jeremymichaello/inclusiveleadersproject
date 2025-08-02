import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  Wind, 
  Waves, 
  Pause, 
  Play, 
  RotateCcw, 
  Brain, 
  Eye, 
  HandIcon,
  Volume2,
  VolumeX
} from "lucide-react";

interface SensoryRegulationLessonsProps {
  isOpen: boolean;
  onClose: () => void;
  currentStressLevel?: 'low' | 'medium' | 'high';
}

export default function SensoryRegulationLessons({ 
  isOpen, 
  onClose, 
  currentStressLevel = 'medium' 
}: SensoryRegulationLessonsProps) {
  const [activeLesson, setActiveLesson] = useState<string>('breathing');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | 'pause'>('inhale');
  const [cycleCount, setCycleCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Breathing exercise timer
  useEffect(() => {
    if (isPlaying && activeLesson === 'breathing') {
      const phases = {
        inhale: { duration: 4000, next: 'hold' },
        hold: { duration: 4000, next: 'exhale' },
        exhale: { duration: 6000, next: 'pause' },
        pause: { duration: 2000, next: 'inhale' }
      };

      const currentPhase = phases[breathingPhase];
      let startTime = Date.now();
      
      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const phaseProgress = (elapsed / currentPhase.duration) * 100;
        
        setProgress(Math.min(phaseProgress, 100));
        
        if (elapsed >= currentPhase.duration) {
          setBreathingPhase(currentPhase.next as typeof breathingPhase);
          setProgress(0);
          
          if (breathingPhase === 'pause') {
            setCycleCount(prev => prev + 1);
          }
        }
      }, 50);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, breathingPhase, activeLesson]);

  const resetExercise = () => {
    setIsPlaying(false);
    setProgress(0);
    setBreathingPhase('inhale');
    setCycleCount(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (audioRef.current) {
      audioRef.current.muted = soundEnabled;
    }
  };

  const getBreathingInstruction = () => {
    const instructions = {
      inhale: "Breathe in slowly through your nose",
      hold: "Hold your breath gently",
      exhale: "Exhale slowly through your mouth",
      pause: "Rest and prepare for the next breath"
    };
    return instructions[breathingPhase];
  };

  const getBreathingColor = () => {
    const colors = {
      inhale: "from-blue-400 to-cyan-400",
      hold: "from-cyan-400 to-teal-400",
      exhale: "from-teal-400 to-green-400",
      pause: "from-green-400 to-blue-400"
    };
    return colors[breathingPhase];
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 border-gray-700">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-orange-400 flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Sensory Regulation Mini-Lessons
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSound}
                className="text-gray-400 hover:text-orange-400"
                aria-label={soundEnabled ? "Mute audio" : "Enable audio"}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-orange-400"
              >
                ✕
              </Button>
            </div>
          </div>
          <p className="text-gray-300 text-sm mt-2">
            Interactive lessons designed to help regulate your nervous system and enhance focus during learning.
          </p>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeLesson} onValueChange={setActiveLesson} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gray-800">
              <TabsTrigger value="breathing" className="text-xs">Breathing</TabsTrigger>
              <TabsTrigger value="grounding" className="text-xs">Grounding</TabsTrigger>
              <TabsTrigger value="mindfulness" className="text-xs">Mindfulness</TabsTrigger>
              <TabsTrigger value="movement" className="text-xs">Movement</TabsTrigger>
              <TabsTrigger value="visualization" className="text-xs">Visualization</TabsTrigger>
            </TabsList>

            {/* Breathing Exercise Lesson */}
            <TabsContent value="breathing" className="space-y-6">
              <Card className="content-card border-blue-400/20">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
                    <Wind className="h-6 w-6" />
                    4-4-6-2 Breathing Technique
                  </CardTitle>
                  <p className="text-gray-300">
                    This evidence-based breathing pattern activates your parasympathetic nervous system, 
                    reducing stress and improving cognitive function for optimal learning.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Breathing Circle Visualization */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative w-64 h-64">
                      <div 
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${getBreathingColor()} transition-all duration-1000 opacity-60`}
                        style={{
                          transform: `scale(${0.5 + (progress / 200)})`
                        }}
                      />
                      <div className="absolute inset-0 rounded-full border-4 border-white/20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="text-2xl font-bold capitalize">{breathingPhase}</div>
                          <div className="text-sm opacity-80">
                            {breathingPhase === 'inhale' ? '4s' : 
                             breathingPhase === 'hold' ? '4s' :
                             breathingPhase === 'exhale' ? '6s' : '2s'}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Progress value={progress} className="w-64" />
                    
                    <div className="text-center space-y-2">
                      <p className="text-lg text-white font-medium">
                        {getBreathingInstruction()}
                      </p>
                      <p className="text-sm text-gray-400">
                        Completed cycles: {cycleCount} / 8
                      </p>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="themed-btn flex items-center gap-2"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        {isPlaying ? 'Pause' : 'Start'}
                      </Button>
                      <Button
                        onClick={resetExercise}
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-700 flex items-center gap-2"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Reset
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-400 mb-2">Learning Benefits</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Reduces cortisol levels, improving memory consolidation</li>
                      <li>• Increases oxygen to the prefrontal cortex for better decision-making</li>
                      <li>• Activates the vagus nerve, promoting calm alertness</li>
                      <li>• Enhances focus and reduces cognitive load during complex topics</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 5-4-3-2-1 Grounding Lesson */}
            <TabsContent value="grounding" className="space-y-6">
              <Card className="content-card border-green-400/20">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
                    <Eye className="h-6 w-6" />
                    5-4-3-2-1 Grounding Technique
                  </CardTitle>
                  <p className="text-gray-300">
                    This sensory awareness exercise grounds you in the present moment, 
                    reducing anxiety and improving learning readiness.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4">
                    {[
                      { count: 5, sense: "THINGS YOU CAN SEE", icon: Eye, color: "text-blue-400" },
                      { count: 4, sense: "THINGS YOU CAN TOUCH", icon: HandIcon, color: "text-green-400" },
                      { count: 3, sense: "THINGS YOU CAN HEAR", icon: Volume2, color: "text-yellow-400" },
                      { count: 2, sense: "THINGS YOU CAN SMELL", icon: Wind, color: "text-purple-400" },
                      { count: 1, sense: "THING YOU CAN TASTE", icon: Heart, color: "text-red-400" }
                    ].map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div key={index} className="bg-gray-800/50 p-4 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center ${item.color}`}>
                              {item.count}
                            </div>
                            <Icon className={`h-5 w-5 ${item.color}`} />
                            <h4 className={`font-semibold ${item.color}`}>{item.sense}</h4>
                          </div>
                          <div className="ml-11 space-y-2">
                            {Array.from({ length: item.count }, (_, i) => (
                              <input
                                key={i}
                                type="text"
                                placeholder={`${item.sense.toLowerCase().replace('things ', '')} #${i + 1}`}
                                className="w-full themed-input p-2 text-sm"
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-400 mb-2">Neuroscience Behind Grounding</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Activates the parasympathetic nervous system</li>
                      <li>• Reduces amygdala activation (fear response)</li>
                      <li>• Enhances present-moment awareness</li>
                      <li>• Improves working memory capacity for learning</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mindfulness Lesson */}
            <TabsContent value="mindfulness" className="space-y-6">
              <Card className="content-card border-purple-400/20">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
                    <Brain className="h-6 w-6" />
                    Mindful Learning Preparation
                  </CardTitle>
                  <p className="text-gray-300">
                    Brief mindfulness exercises to optimize your mental state for absorbing complex material.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="bg-gray-800/50 p-6 rounded-lg text-center">
                      <h4 className="font-semibold text-purple-400 mb-4">Body Scan Check-In</h4>
                      <p className="text-gray-300 mb-4">
                        Take a moment to notice physical sensations without judgment.
                      </p>
                      <div className="space-y-3">
                        {[
                          "Notice the weight of your body in the chair",
                          "Observe any tension in your shoulders or jaw",
                          "Feel your feet on the ground",
                          "Notice your breathing without changing it",
                          "Acknowledge any thoughts without engaging them"
                        ].map((instruction, index) => (
                          <div key={index} className="flex items-center gap-3 text-left">
                            <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-bold">
                              {index + 1}
                            </div>
                            <p className="text-gray-300">{instruction}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-gray-800/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-orange-400 mb-2">Learning State Benefits</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        <li>• Increases neuroplasticity for better skill acquisition</li>
                        <li>• Reduces cognitive interference from stress</li>
                        <li>• Enhances metacognitive awareness</li>
                        <li>• Improves emotional regulation during challenging content</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Movement Lesson */}
            <TabsContent value="movement" className="space-y-6">
              <Card className="content-card border-yellow-400/20">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
                    <Waves className="h-6 w-6" />
                    Micro-Movement Energizers
                  </CardTitle>
                  <p className="text-gray-300">
                    Short movement breaks to increase blood flow and cognitive performance.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Neck & Shoulder Release",
                        duration: "30 seconds",
                        steps: [
                          "Slowly roll shoulders backward 5 times",
                          "Gently turn head left and right",
                          "Look up and down slowly",
                          "Take 3 deep breaths"
                        ]
                      },
                      {
                        title: "Seated Spinal Twist",
                        duration: "45 seconds",
                        steps: [
                          "Sit tall with feet flat on floor",
                          "Place right hand on left knee",
                          "Gently twist to the left",
                          "Hold for 15 seconds, repeat other side"
                        ]
                      },
                      {
                        title: "Wrist & Finger Stretch",
                        duration: "30 seconds",
                        steps: [
                          "Extend arms forward, palms down",
                          "Gently pull fingers back with other hand",
                          "Hold for 15 seconds each hand",
                          "Make fists and release 5 times"
                        ]
                      },
                      {
                        title: "Eye Movement Exercise",
                        duration: "60 seconds",
                        steps: [
                          "Look far away for 10 seconds",
                          "Focus on something 3 feet away",
                          "Blink slowly 10 times",
                          "Draw figure-8s with your eyes"
                        ]
                      }
                    ].map((exercise, index) => (
                      <div key={index} className="bg-gray-800/50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-yellow-400">{exercise.title}</h4>
                          <span className="text-xs text-gray-400">{exercise.duration}</span>
                        </div>
                        <ul className="space-y-1">
                          {exercise.steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-yellow-400 mt-1">•</span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-400 mb-2">Movement & Learning Connection</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Increases BDNF (brain-derived neurotrophic factor)</li>
                      <li>• Improves blood flow to prefrontal cortex</li>
                      <li>• Reduces muscle tension that impairs concentration</li>
                      <li>• Releases endorphins for positive learning state</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Visualization Lesson */}
            <TabsContent value="visualization" className="space-y-6">
              <Card className="content-card border-indigo-400/20">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
                    <Eye className="h-6 w-6" />
                    Learning Success Visualization
                  </CardTitle>
                  <p className="text-gray-300">
                    Mental imagery techniques to enhance learning confidence and retention.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gray-800/50 p-6 rounded-lg">
                    <h4 className="font-semibold text-indigo-400 mb-4 text-center">Guided Learning Visualization</h4>
                    
                    <div className="space-y-4 text-gray-300">
                      <p className="text-center text-sm opacity-80">
                        Close your eyes and follow along with this mental imagery exercise:
                      </p>
                      
                      <div className="space-y-3">
                        {[
                          "Imagine yourself successfully completing this learning module",
                          "See yourself confidently applying new knowledge",
                          "Visualize sharing insights with your team",
                          "Feel the satisfaction of personal growth",
                          "Picture how this learning will benefit your work"
                        ].map((step, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold mt-1">
                              {index + 1}
                            </div>
                            <div>
                              <p className="text-gray-300">{step}</p>
                              <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                <div className="bg-indigo-400 h-1 rounded-full transition-all duration-500" style={{ width: `${(index + 1) * 20}%` }}></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-400 mb-2">Visualization Research</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• Mental rehearsal improves actual performance by 16-23%</li>
                      <li>• Activates the same neural pathways as real experience</li>
                      <li>• Reduces performance anxiety and builds confidence</li>
                      <li>• Enhances motivation and goal commitment</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-center mt-8">
            <Button
              onClick={onClose}
              className="themed-btn px-8 py-3"
            >
              Continue Learning
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Hidden audio element for ambient sounds */}
      <audio
        ref={audioRef}
        loop
        muted={!soundEnabled}
        className="hidden"
      >
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqF" type="audio/wav" />
      </audio>
    </div>
  );
}