import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, GripVertical, Check, AlertCircle } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TeamMemberContribution {
  userId: string;
  userName: string;
  contributions: string[];
  hasContributed: boolean;
}

interface InteractiveActivityCardProps {
  title: string;
  description: string;
  prompts: string[];
  milestones: string[];
  setMilestones: (milestones: string[]) => void;
  teamMembers?: { id: string; name: string }[];
  teamContributions?: TeamMemberContribution[];
  currentUserId?: string;
  onAddMilestone: (milestone: string) => void;
  onRemoveMilestone: (index: number) => void;
  starCompassValues?: string[];
}

function SortableItem({ id, milestone, onRemove }: { id: string; milestone: string; onRemove: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg group"
    >
      <div {...attributes} {...listeners} className="cursor-move">
        <GripVertical className="h-4 w-4 text-gray-500 group-hover:text-gray-400" />
      </div>
      <span className="flex-1 text-gray-300">{milestone}</span>
      <button
        onClick={onRemove}
        className="text-red-400 hover:text-red-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity"
      >
        Remove
      </button>
    </div>
  );
}

export default function InteractiveActivityCard(props: InteractiveActivityCardProps) {
  const [newMilestone, setNewMilestone] = useState("");
  const [allTeamMembers, setAllTeamMembers] = useState<Set<string>>(new Set());
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Check if all team members have contributed
  const allMembersContributed = props.teamMembers && props.teamContributions
    ? props.teamMembers.every(member => 
        props.teamContributions?.find(tc => tc.userId === member.id)?.hasContributed
      )
    : true;

  const handleAddMilestone = () => {
    if (newMilestone.trim()) {
      props.onAddMilestone(newMilestone.trim());
      setNewMilestone("");
    }
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = props.milestones.findIndex((m, i) => `milestone-${i}` === active.id);
      const newIndex = props.milestones.findIndex((m, i) => `milestone-${i}` === over.id);
      
      props.setMilestones(arrayMove(props.milestones, oldIndex, newIndex));
    }
  };

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
            <Activity className="h-5 w-5" />
            {props.title || "Interactive Activity"}
          </CardTitle>
          {props.teamMembers && (
            <Badge variant={allMembersContributed ? "default" : "secondary"} className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {props.teamContributions?.filter(tc => tc.hasContributed).length || 0}/{props.teamMembers.length} contributed
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-gray-300 mb-4">{props.description}</p>
          
          {props.prompts && props.prompts.length > 0 && (
            <div className="bg-gray-800/50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-orange-400 mb-2">Consider these prompts:</h4>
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
            <div className="flex flex-wrap gap-2 mb-4">
              {props.starCompassValues.map((value, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {value}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {!allMembersContributed && props.teamMembers && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5" />
            <p className="text-sm text-yellow-400">
              All team members must contribute before progressing to the next activity.
            </p>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex gap-3">
            <Input
              value={newMilestone}
              onChange={(e) => setNewMilestone(e.target.value)}
              placeholder="Add your insight or observation..."
              className="themed-input flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleAddMilestone()}
            />
            <Button onClick={handleAddMilestone} className="themed-btn">
              Add
            </Button>
          </div>

          {props.milestones.length > 0 && (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={props.milestones.map((_, i) => `milestone-${i}`)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2">
                  {props.milestones.map((milestone, index) => (
                    <SortableItem
                      key={`milestone-${index}`}
                      id={`milestone-${index}`}
                      milestone={milestone}
                      onRemove={() => props.onRemoveMilestone(index)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>

        {props.teamContributions && props.teamContributions.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-700">
            <h4 className="font-semibold text-gray-400 mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Team Contributions
            </h4>
            <div className="space-y-2">
              {props.teamContributions.map((contribution) => (
                <div key={contribution.userId} className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-2 min-w-[150px]">
                    {contribution.hasContributed ? (
                      <Check className="h-4 w-4 text-green-400" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-gray-600" />
                    )}
                    <span className={contribution.hasContributed ? "text-gray-300" : "text-gray-500"}>
                      {contribution.userName}
                    </span>
                  </div>
                  <span className="text-gray-500">
                    {contribution.contributions.length} contributions
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}