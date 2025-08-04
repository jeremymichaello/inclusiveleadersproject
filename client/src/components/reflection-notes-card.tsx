import { useState, useEffect, memo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Users, Eye, EyeOff, Save } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface TeamReflection {
  userId: string;
  userName: string;
  reflection: string;
  timestamp: string;
}

interface ReflectionNotesCardProps {
  reflections: string;
  setReflections: (reflections: string) => void;
  prompts: string[];
  teamReflections?: TeamReflection[];
  currentUserId?: string;
  showTeamReflections?: boolean;
  starCompassValues?: string[];
  onSave?: () => void;
  isSaving?: boolean;
}

const ReflectionNotesCard = memo(function ReflectionNotesCard(props: ReflectionNotesCardProps) {
  const [showTeam, setShowTeam] = useState(props.showTeamReflections ?? true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    setHasUnsavedChanges(false);
  }, [props.isSaving]);

  const handleReflectionChange = useCallback((value: string) => {
    props.setReflections(value);
    setHasUnsavedChanges(true);
  }, [props]);

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Reflection & Notes
          </CardTitle>
          {props.teamReflections && props.teamReflections.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTeam(!showTeam)}
              className="flex items-center gap-2"
            >
              {showTeam ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showTeam ? "Hide" : "Show"} Team ({props.teamReflections.length})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {props.prompts && props.prompts.length > 0 && (
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <h4 className="font-semibold text-orange-400 mb-2">Reflection prompts:</h4>
            <ul className="space-y-1">
              {props.prompts.map((prompt, index) => (
                <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {props.starCompassValues && props.starCompassValues.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-400">STAR Compass Values:</span>
            {props.starCompassValues.map((value, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {value}
              </Badge>
            ))}
          </div>
        )}

        <div className="space-y-3">
          <div className="relative">
            <Textarea
              value={props.reflections}
              onChange={(e) => handleReflectionChange(e.target.value)}
              placeholder="What insights or questions emerged for you during this module? Your reflections will be visible to your team members..."
              className="themed-input min-h-[150px] resize-y"
            />
            {hasUnsavedChanges && (
              <div className="absolute bottom-2 right-2">
                <Badge variant="secondary" className="text-xs">
                  Unsaved changes
                </Badge>
              </div>
            )}
          </div>

          {props.onSave && (
            <div className="flex justify-end">
              <Button 
                onClick={props.onSave} 
                disabled={props.isSaving || !hasUnsavedChanges}
                className="themed-btn flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                {props.isSaving ? "Saving..." : "Save Reflection"}
              </Button>
            </div>
          )}
        </div>

        {showTeam && props.teamReflections && props.teamReflections.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-700">
            <h4 className="font-semibold text-gray-400 mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Team Reflections
            </h4>
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-4">
                {props.teamReflections.map((reflection) => (
                  <div 
                    key={reflection.userId} 
                    className={`p-4 rounded-lg ${
                      reflection.userId === props.currentUserId 
                        ? "bg-orange-500/10 border border-orange-500/30" 
                        : "bg-gray-800/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-300">
                          {reflection.userName}
                        </span>
                        {reflection.userId === props.currentUserId && (
                          <Badge variant="outline" className="text-xs">You</Badge>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(reflection.timestamp), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                      {reflection.reflection}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

export default ReflectionNotesCard;