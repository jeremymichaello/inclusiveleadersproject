import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, Users, Target } from "lucide-react";

interface ModulePreviewProps {
  module: {
    id: string;
    title: string;
    description: string;
    duration?: number;
    objectives?: string[];
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    collaborativeActivity?: boolean;
  };
}

const ModulePreview = memo(({ module }: ModulePreviewProps) => {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  return (
    <Card className="bg-gray-800/50 border-gray-700 mb-6">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl text-orange-400 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Module Preview
          </CardTitle>
          {module.difficulty && (
            <Badge className={`${difficultyColors[module.difficulty]} border`}>
              {module.difficulty}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-300 mb-2">{module.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{module.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {module.duration && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Clock className="h-4 w-4 text-orange-400" />
              <span>{module.duration} minutes</span>
            </div>
          )}
          
          {module.collaborativeActivity && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Users className="h-4 w-4 text-green-400" />
              <span>Team Activity</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Target className="h-4 w-4 text-blue-400" />
            <span>Interactive Content</span>
          </div>
        </div>

        {module.objectives && module.objectives.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-300 mb-2">Learning Objectives:</h4>
            <ul className="space-y-1">
              {module.objectives.map((objective, index) => (
                <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  {objective}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

ModulePreview.displayName = "ModulePreview";
export default ModulePreview;