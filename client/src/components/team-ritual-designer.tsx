import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, Clock, Users, Wand2, Plus, Trash2, ArrowUp, ArrowDown, Save, X, Copy, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";

interface RitualDesignerProps {
  teamId?: string;
  onComplete: () => void;
  onCancel: () => void;
}

interface CeremonyStep {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  type: 'opening' | 'main_activity' | 'reflection' | 'action_planning' | 'closing';
  starCompassFocus?: 'sensing' | 'tracking' | 'aligning' | 'restoring';
  rootedPrompt?: string;
  facilitationNotes: string;
  adaptiveElements?: {
    forNorth?: string;
    forEast?: string;
    forSouth?: string;
    forWest?: string;
  };
}

interface RitualFormData {
  name: string;
  description: string;
  type: string;
  frequency: string;
  duration: number;
  starCompassPhase: string;
  ceremonyStructure: CeremonyStep[];
  effectivenessMetrics: string[];
  requiredRoles: string[];
  isActive: boolean;
}

const ritualTypes = [
  { value: 'weekly_checkin', label: 'Weekly Check-in', description: 'Regular team alignment and progress sharing' },
  { value: 'project_kickoff', label: 'Project Kickoff', description: 'Launch new projects with clear vision and roles' },
  { value: 'retrospective', label: 'Retrospective', description: 'Reflect on past work and identify improvements' },
  { value: 'celebration', label: 'Celebration', description: 'Acknowledge achievements and milestones' },
  { value: 'decision_making', label: 'Decision Making', description: 'Structured decision-making sessions' },
  { value: 'custom', label: 'Custom', description: 'Design your own ritual type' }
];

const frequencies = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'bi-weekly', label: 'Bi-weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'project-based', label: 'Project-based' },
  { value: 'one-time', label: 'One-time' }
];

const starCompassPhases = [
  { value: 'sensing', label: 'Sensing', description: 'Awareness and observation' },
  { value: 'tracking', label: 'Tracking', description: 'Analysis and data gathering' },
  { value: 'aligning', label: 'Aligning', description: 'Coordination and collaboration' },
  { value: 'restoring', label: 'Restoring', description: 'Innovation and renewal' },
  { value: 'all', label: 'All Phases', description: 'Comprehensive approach' }
];

const stepTypes = [
  { value: 'opening', label: 'Opening', description: 'Set context and create psychological safety' },
  { value: 'main_activity', label: 'Main Activity', description: 'Core ritual activities and discussions' },
  { value: 'reflection', label: 'Reflection', description: 'Individual or group reflection time' },
  { value: 'action_planning', label: 'Action Planning', description: 'Create commitments and next steps' },
  { value: 'closing', label: 'Closing', description: 'Wrap up and reinforce key messages' }
];

const effectivenessMetrics = [
  'participant_engagement',
  'clarity_of_outcomes',
  'action_items_generated',
  'psychological_safety',
  'team_alignment',
  'innovation_sparked',
  'conflict_resolution',
  'energy_level',
  'time_efficiency',
  'follow_through_rate'
];

const rootedPrompts = [
  "What seeds of wisdom emerged from this discussion?",
  "How does our team environment (soil) support or challenge this initiative?",
  "What nourishment (water) does our team need to grow in this area?",
  "What core values (seeds) should guide our decision here?",
  "How can we adapt to the changing environment (soil) around us?",
  "What new growth (water) opportunities do we see ahead?"
];

export default function TeamRitualDesigner({ teamId, onComplete, onCancel }: RitualDesignerProps) {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("basic");
  const [formData, setFormData] = useState<RitualFormData>({
    name: "",
    description: "",
    type: "",
    frequency: "",
    duration: 30,
    starCompassPhase: "",
    ceremonyStructure: [],
    effectivenessMetrics: [],
    requiredRoles: [],
    isActive: true
  });
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

  const { data: ritualTemplates = [] } = useQuery<any[]>({
    queryKey: ["/api/ritual-templates"],
  });

  const { data: userTeams = [] } = useQuery<any[]>({
    queryKey: ["/api/teams/my"],
  });

  const createRitualMutation = useMutation({
    mutationFn: (ritualData: any) => apiRequest("POST", "/api/team-rituals", ritualData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/team-rituals"] });
      onComplete();
    },
  });

  const addStep = () => {
    const newStep: CeremonyStep = {
      id: `step-${Date.now()}`,
      title: "",
      description: "",
      duration: 5,
      type: 'main_activity',
      facilitationNotes: "",
    };
    setFormData(prev => ({
      ...prev,
      ceremonyStructure: [...prev.ceremonyStructure, newStep]
    }));
  };

  const updateStep = (stepId: string, updates: Partial<CeremonyStep>) => {
    setFormData(prev => ({
      ...prev,
      ceremonyStructure: prev.ceremonyStructure.map(step =>
        step.id === stepId ? { ...step, ...updates } : step
      )
    }));
  };

  const removeStep = (stepId: string) => {
    setFormData(prev => ({
      ...prev,
      ceremonyStructure: prev.ceremonyStructure.filter(step => step.id !== stepId)
    }));
  };

  const moveStep = (stepId: string, direction: 'up' | 'down') => {
    setFormData(prev => {
      const steps = [...prev.ceremonyStructure];
      const index = steps.findIndex(step => step.id === stepId);
      if (index === -1) return prev;

      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= steps.length) return prev;

      [steps[index], steps[newIndex]] = [steps[newIndex], steps[index]];
      return { ...prev, ceremonyStructure: steps };
    });
  };

  const loadTemplate = (templateId: string) => {
    const template = ritualTemplates.find((t) => t.id === templateId);
    if (!template) return;

    setFormData(prev => ({
      ...prev,
      name: template.name,
      description: template.description,
      type: template.category,
      duration: template.estimatedDuration,
      starCompassPhase: template.starCompassFocus,
      ceremonyStructure: template.ceremonyStructure.map((step: any, index: number) => ({
        ...step,
        id: `step-${Date.now()}-${index}`
      }))
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.type || formData.ceremonyStructure.length === 0) {
      return;
    }

    const currentTeamId = teamId || userTeams[0]?.id;
    if (!currentTeamId) return;

    await createRitualMutation.mutateAsync({
      ...formData,
      teamId: currentTeamId,
      ceremonyStructure: formData.ceremonyStructure,
      effectivenessMetrics: formData.effectivenessMetrics,
      requiredRoles: formData.requiredRoles.length > 0 ? formData.requiredRoles : null,
      rootedIntegration: {
        enabled: formData.ceremonyStructure.some(step => step.rootedPrompt),
        prompts: formData.ceremonyStructure
          .filter(step => step.rootedPrompt)
          .map(step => step.rootedPrompt)
      },
      adaptiveElements: formData.ceremonyStructure
        .filter(step => step.adaptiveElements)
        .reduce((acc, step) => ({
          ...acc,
          [step.id]: step.adaptiveElements
        }), {})
    });
  };

  const totalDuration = formData.ceremonyStructure.reduce((sum, step) => sum + step.duration, 0);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-purple-700 bg-gradient-to-b from-purple-900/30 to-gray-900">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <Wand2 className="h-6 w-6" />
                Team Ritual Designer
              </CardTitle>
              <Button variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-gray-300">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-gray-400 text-sm">
              Design custom team ceremonies that integrate STAR Compass methodology with measurable effectiveness tracking.
            </p>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-gray-800">
                <TabsTrigger value="basic" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Basics
                </TabsTrigger>
                <TabsTrigger value="ceremony" className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Ceremony
                </TabsTrigger>
                <TabsTrigger value="effectiveness" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Effectiveness
                </TabsTrigger>
                <TabsTrigger value="templates" className="flex items-center gap-2">
                  <Copy className="h-4 w-4" />
                  Templates
                </TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-6">
                <Card className="bg-purple-900/30 border-purple-700/50">
                  <CardHeader>
                    <CardTitle className="text-purple-300">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-300">Ritual Name</Label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., Weekly STAR Check-in"
                          className="bg-gray-700 border-gray-600 text-gray-300"
                        />
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Type</Label>
                        <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                          <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                            <SelectValue placeholder="Select ritual type..." />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-700 border-gray-600">
                            {ritualTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                <div>
                                  <p className="font-medium">{type.label}</p>
                                  <p className="text-sm text-gray-400">{type.description}</p>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-gray-300">Frequency</Label>
                        <Select value={formData.frequency} onValueChange={(value) => setFormData(prev => ({ ...prev, frequency: value }))}>
                          <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                            <SelectValue placeholder="How often..." />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-700 border-gray-600">
                            {frequencies.map((freq) => (
                              <SelectItem key={freq.value} value={freq.value}>
                                {freq.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-gray-300">STAR Compass Phase</Label>
                        <Select value={formData.starCompassPhase} onValueChange={(value) => setFormData(prev => ({ ...prev, starCompassPhase: value }))}>
                          <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                            <SelectValue placeholder="Primary focus..." />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-700 border-gray-600">
                            {starCompassPhases.map((phase) => (
                              <SelectItem key={phase.value} value={phase.value}>
                                <div>
                                  <p className="font-medium">{phase.label}</p>
                                  <p className="text-sm text-gray-400">{phase.description}</p>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-gray-300">Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe the purpose and goals of this ritual..."
                        className="bg-gray-700 border-gray-600 text-gray-300"
                        rows={3}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="active"
                        checked={formData.isActive}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                      />
                      <Label htmlFor="active" className="text-gray-300">
                        Active (available for scheduling)
                      </Label>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ceremony" className="space-y-6">
                <Card className="bg-blue-900/30 border-blue-700/50">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-blue-300">Ceremony Structure</CardTitle>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-400">{totalDuration} minutes total</span>
                        <Button onClick={addStep} size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Plus className="h-4 w-4 mr-1" />
                          Add Step
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {formData.ceremonyStructure.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <Play className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No ceremony steps defined yet.</p>
                        <p className="text-sm">Click "Add Step" to start building your ritual structure.</p>
                      </div>
                    ) : (
                      formData.ceremonyStructure.map((step, index) => (
                        <Card key={step.id} className="bg-gray-800/50 border-gray-600">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  Step {index + 1}
                                </Badge>
                                <Select 
                                  value={step.type} 
                                  onValueChange={(value) => updateStep(step.id, { type: value as any })}
                                >
                                  <SelectTrigger className="w-40 h-8 bg-gray-700 border-gray-600 text-gray-300">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-gray-700 border-gray-600">
                                    {stepTypes.map((type) => (
                                      <SelectItem key={type.value} value={type.value}>
                                        {type.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => moveStep(step.id, 'up')}
                                  disabled={index === 0}
                                  className="h-8 w-8 p-0"
                                >
                                  <ArrowUp className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => moveStep(step.id, 'down')}
                                  disabled={index === formData.ceremonyStructure.length - 1}
                                  className="h-8 w-8 p-0"
                                >
                                  <ArrowDown className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeStep(step.id)}
                                  className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="col-span-2">
                                <Label className="text-gray-300 text-sm">Title</Label>
                                <Input
                                  value={step.title}
                                  onChange={(e) => updateStep(step.id, { title: e.target.value })}
                                  placeholder="Step title..."
                                  className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
                                />
                              </div>
                              
                              <div>
                                <Label className="text-gray-300 text-sm">Duration (minutes)</Label>
                                <Input
                                  type="number"
                                  value={step.duration}
                                  onChange={(e) => updateStep(step.id, { duration: parseInt(e.target.value) || 0 })}
                                  className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
                                  min="1"
                                />
                              </div>
                            </div>

                            <div className="mt-4 space-y-3">
                              <div>
                                <Label className="text-gray-300 text-sm">Description</Label>
                                <Textarea
                                  value={step.description}
                                  onChange={(e) => updateStep(step.id, { description: e.target.value })}
                                  placeholder="What happens in this step..."
                                  className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
                                  rows={2}
                                />
                              </div>

                              <div>
                                <Label className="text-gray-300 text-sm">ROOTED Prompt (optional)</Label>
                                <Select 
                                  value={step.rootedPrompt || ""} 
                                  onValueChange={(value) => updateStep(step.id, { rootedPrompt: value || undefined })}
                                >
                                  <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                                    <SelectValue placeholder="Select a ROOTED prompt..." />
                                  </SelectTrigger>
                                  <SelectContent className="bg-gray-700 border-gray-600">
                                    <SelectItem value="">No prompt</SelectItem>
                                    {rootedPrompts.map((prompt, idx) => (
                                      <SelectItem key={idx} value={prompt}>
                                        {prompt}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div>
                                <Label className="text-gray-300 text-sm">Facilitation Notes</Label>
                                <Textarea
                                  value={step.facilitationNotes}
                                  onChange={(e) => updateStep(step.id, { facilitationNotes: e.target.value })}
                                  placeholder="Notes for the facilitator..."
                                  className="bg-gray-700 border-gray-600 text-gray-300 mt-1"
                                  rows={2}
                                />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="effectiveness" className="space-y-6">
                <Card className="bg-green-900/30 border-green-700/50">
                  <CardHeader>
                    <CardTitle className="text-green-300">Effectiveness Tracking</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="text-gray-300 mb-3 block">Select metrics to track (choose multiple)</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {effectivenessMetrics.map((metric) => (
                          <div key={metric} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={metric}
                              checked={formData.effectivenessMetrics.includes(metric)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFormData(prev => ({
                                    ...prev,
                                    effectivenessMetrics: [...prev.effectivenessMetrics, metric]
                                  }));
                                } else {
                                  setFormData(prev => ({
                                    ...prev,
                                    effectivenessMetrics: prev.effectivenessMetrics.filter(m => m !== metric)
                                  }));
                                }
                              }}
                              className="rounded border-gray-600 bg-gray-700"
                            />
                            <Label htmlFor={metric} className="text-sm text-gray-300 cursor-pointer">
                              {metric.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator className="bg-gray-600" />

                    <div>
                      <Label className="text-gray-300 mb-3 block">Required STAR Compass Roles (optional)</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {['north', 'east', 'south', 'west'].map((direction) => (
                          <div key={direction} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={direction}
                              checked={formData.requiredRoles.includes(direction)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFormData(prev => ({
                                    ...prev,
                                    requiredRoles: [...prev.requiredRoles, direction]
                                  }));
                                } else {
                                  setFormData(prev => ({
                                    ...prev,
                                    requiredRoles: prev.requiredRoles.filter(r => r !== direction)
                                  }));
                                }
                              }}
                              className="rounded border-gray-600 bg-gray-700"
                            />
                            <Label htmlFor={direction} className="text-sm text-gray-300 cursor-pointer capitalize">
                              {direction} (Vision/Analysis/People/Innovation)
                            </Label>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-2">
                        If selected, the ritual will be most effective when these leadership styles are present.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="templates" className="space-y-6">
                <Card className="bg-yellow-900/30 border-yellow-700/50">
                  <CardHeader>
                    <CardTitle className="text-yellow-300">Start from Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {ritualTemplates.length === 0 ? (
                        <div className="col-span-2 text-center py-8 text-gray-400">
                          <Copy className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No templates available yet.</p>
                          <p className="text-sm">Create your own ritual from scratch using the other tabs.</p>
                        </div>
                      ) : (
                        ritualTemplates.map((template) => (
                          <Card key={template.id} className="bg-gray-800/50 border-gray-600 cursor-pointer hover:border-yellow-500/50 transition-colors">
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-gray-200">{template.name}</h4>
                                <Badge variant="outline" className="text-xs">
                                  {template.estimatedDuration}min
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-400 mb-3">{template.description}</p>
                              <div className="flex justify-between items-center">
                                <Badge className="text-xs">
                                  {template.starCompassFocus}
                                </Badge>
                                <Button
                                  size="sm"
                                  onClick={() => loadTemplate(template.id)}
                                  className="bg-yellow-600 hover:bg-yellow-700"
                                >
                                  Use Template
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-700">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-gray-400">
                  {formData.ceremonyStructure.length} steps
                </Badge>
                <Badge variant="outline" className="text-gray-400">
                  {totalDuration} minutes
                </Badge>
                <Badge variant="outline" className="text-gray-400">
                  {formData.effectivenessMetrics.length} metrics tracked
                </Badge>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onCancel} className="text-gray-300 border-gray-600">
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.name || !formData.type || formData.ceremonyStructure.length === 0 || createRitualMutation.isPending}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {createRitualMutation.isPending ? "Creating..." : "Create Ritual"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}