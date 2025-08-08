import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Save, Download } from "lucide-react";
import type { Module, UserProgress } from "@shared/schema";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import UnifiedBackground from "@/components/unified-background";
import ProfessionalSpotlightCard from "@/components/professional-spotlight-card";
import MeaningfulReadingsCard from "@/components/meaningful-readings-card";
import InteractiveActivityCard from "@/components/interactive-activity-card";
import ReflectionNotesCard from "@/components/reflection-notes-card";
import ModuleNarrativeCard from "@/components/module-narrative-card";
import LeadershipFrameworkVisual from "@/components/leadership-framework-visual";
import { useToast } from "@/hooks/use-toast";
import { getModuleContentData } from "../lib/module-content-data";

interface ModuleContentProps {
  module: Module;
  progress: UserProgress | undefined;
  onSaveProgress: (data?: any) => void;
  onComplete: () => void;
  isCompleted: boolean;
  isSaving: boolean;
  teamMembers?: { id: string; name: string }[];
  currentUserId?: string;
}

export default function ModuleContent({ 
  module, 
  progress, 
  onSaveProgress, 
  onComplete, 
  isCompleted, 
  isSaving,
  teamMembers,
  currentUserId
}: ModuleContentProps) {
  const [reflections, setReflections] = useState((progress?.data as any)?.reflections || "");
  const [milestones, setMilestones] = useState<string[]>((progress?.data as any)?.milestones || []);
  const [newMilestone, setNewMilestone] = useState("");

  const { toast } = useToast();
  const moduleContent = getModuleContentData(module.id);

  const handleSave = () => {
    onSaveProgress({
      reflections,
      milestones,
      timestamp: new Date().toISOString(),
    });
  };

  const handleExportPDF = async () => {
    try {
      // Gather all learning materials for export
      const exportData = {
        module: {
          id: module.id,
          title: module.title,
          description: module.description,
        },
        progress: {
          reflections: reflections,
          milestones: milestones,
          completed: isCompleted,
          timestamp: new Date().toISOString(),
        },
        content: moduleContent,
        learningObjectives: moduleContent?.learningPoints || [],
        phaseActivities: {
          phase1: "Cultural Artifacts Inventory and Readiness Assessment",
          phase2: "Values Mapping and Cognitive Restructuring",
          phase3: "Inclusive Leadership Identity Development",
          phase4: "Implementation Roadmap and Institutionalization"
        },
        collaborativeWork: {
          teamMembers: teamMembers || [],
          currentUser: currentUserId,
          artifacts: milestones,
          reflectionNotes: reflections
        }
      };

      // Create downloadable content
      const content = `
# ${module.title} - Learning Artifact
## Module ${module.id}

### Overview
${module.description}

### Featured Learning Video
${moduleContent?.professional?.name || 'Professional Expert'}: ${moduleContent?.professional?.videoTitle || 'Professional Insights'}
${moduleContent?.professional?.videoUrl || ''}

### Learning Objectives
${moduleContent?.learningPoints?.map(point => `• ${point}`).join('\n') || '• Understanding organizational culture frameworks\n• Developing inclusive leadership practices\n• Building sustainable cultural change processes'}

### Phase 1: Unfreezing - Creating Readiness for Change
**Objective:** Create psychological safety and motivation for cultural change by identifying current cultural artifacts.

**Cultural Artifacts Identified:**
${milestones.length > 0 ? milestones.map(milestone => `• ${milestone}`).join('\n') : '• No artifacts recorded yet'}

### Phase 2: Learning New Concepts
**Objective:** Develop new mental models about inclusive organizational culture through cognitive restructuring.

**Key Concepts:**
• Edgar Schein's Three Levels of Culture:
  - Artifacts: Observable behaviors and structures
  - Espoused Values: Stated beliefs and strategies  
  - Basic Assumptions: Unconscious, taken-for-granted beliefs
• Leadership & Culture Change Process
• Values Mapping and Practice Alignment

### Phase 3: Internalizing New Concepts
**Objective:** Develop new identity and relationships through inclusive leadership practice.

**Focus Areas:**
• Inclusive Leadership Identity Development
• Relationship Building Strategies
• Team Collaboration and Support Systems

### Phase 4: Refreezing - Institutionalizing New Culture
**Objective:** Create sustainable systems that embed inclusive leadership principles permanently.

**Implementation Areas:**
• Short-term Changes (1-3 months)
• Medium-term Structural Changes (3-12 months)  
• Long-term Sustainability Measures (1+ years)
• Success Metrics and Accountability Systems

### Personal Reflections
${reflections || 'No reflections recorded yet.'}

### Collaborative Work Summary
**Team Members:** ${teamMembers?.map(member => member.name).join(', ') || 'Individual work'}
**Artifacts Created:** ${milestones.length} cultural artifacts documented
**Completion Status:** ${isCompleted ? 'Completed' : 'In Progress'}
**Last Updated:** ${new Date().toLocaleDateString()}

### Resources for Continued Learning
• ${moduleContent?.readings?.[0]?.title || 'Primary Reading'} - ${moduleContent?.readings?.[0]?.url || ''}
• Video: ${moduleContent?.professional?.videoTitle || 'Professional Insights'} - ${moduleContent?.professional?.videoUrl || ''}
• Module Content: Additional readings and professional spotlights as provided

---
Generated on ${new Date().toLocaleString()}
Inclusive Leaders Project - Module ${module.id}
      `;

      // Create and download the file
      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Module_${module.id}_Learning_Artifact.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Learning Artifact Downloaded",
        description: `Module ${module.id} learning materials have been exported successfully.`,
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export learning artifact. Please try again.",
        variant: "destructive",
      });
    }
  };

  const addMilestone = () => {
    if (newMilestone.trim()) {
      setMilestones([...milestones, newMilestone.trim()]);
      setNewMilestone("");
    }
  };

  const removeMilestone = (index: number) => {
    setMilestones(milestones.filter((_, i) => i !== index));
  };

  // Determine unit ID based on module ID
  const getUnitId = (moduleId: string) => {
    const [quadrant] = moduleId.split('.');
    switch (quadrant) {
      case '1': return 'north';
      case '2': return 'east';
      case '3': return 'south';
      case '4': return 'west';
      default: return 'north';
    }
  };

  // Get module-specific content based on module ID
  const getModuleContent = () => {
    // Handle all modules 1.1-4.8 with comprehensive template
    if (module.id.match(/^[1-4]\.[1-8]$/)) {
      const unitId = getUnitId(module.id);
      
      return (
        <div className="space-y-8">
          {/* PDF Export Button */}
          <div className="flex justify-end">
            <Button
              variant="outline"
              onClick={handleExportPDF}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>

          {/* Learning Objectives - Embedded for this module */}
          <MicroLearningObjectives moduleId={module.id} unitId={unitId} />
          
          {/* Leadership Framework Visual */}
          <LeadershipFrameworkVisual />

          {/* Module Narrative Content */}
          {moduleContent?.narrativeContent && (
            <ModuleNarrativeCard 
              narrativeContent={moduleContent.narrativeContent} 
              moduleId={module.id} 
            />
          )}
          
          {/* Embedded Reading Summaries - No External Links Required */}
          <MeaningfulReadingsCard moduleId={module.id} />
          
          {/* Module Overview Card with Edgar Schein Video */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Module Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-6">
                {module.description}
              </p>
              
              {/* Featured Video from Professional Expert */}
              {moduleContent?.professional && (
                <div className="mb-6">
                  <h4 className="font-semibold text-orange-400 mb-3">Featured Video: {moduleContent.professional.videoTitle}</h4>
                  <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <iframe
                      src={moduleContent.professional.videoUrl.replace('youtu.be', 'www.youtube.com/embed').replace('youtube.com/watch?v=', 'youtube.com/embed/').replace('?feature=shared', '')}
                      title={moduleContent.professional.videoTitle}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <p className="text-gray-400 text-sm mt-2">
                    {moduleContent.professional.name} - {moduleContent.professional.expertise}: {moduleContent.professional.description}
                  </p>
                </div>
              )}
              
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-400 mb-2">What You'll Learn</h4>
                <ul className="space-y-2 text-gray-300">
                  {moduleContent?.learningPoints?.map((point: string, index: number) => (
                    <li key={index}>• {point}</li>
                  )) || [
                    <li key="1">• Core concepts and frameworks</li>,
                    <li key="2">• Practical tools and techniques</li>,
                    <li key="3">• Real-world applications</li>,
                    <li key="4">• Team collaboration strategies</li>
                  ]}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Module-Specific Framework or Activity */}
          {moduleContent?.activityDescription && (
            <Card className="content-card border-orange-400/20">
              <CardHeader>
                <CardTitle className="font-serif text-2xl gradient-text">Module Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Activity Description */}
                <div className="text-gray-300 space-y-3">
                  <p className="text-lg font-medium text-orange-400">
                    Activity Focus
                  </p>
                  <p>
                    {moduleContent?.activityDescription}
                  </p>
                </div>
                {/* Activity Prompts */}
                {moduleContent?.activityPrompts && moduleContent.activityPrompts.length > 0 && (
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-400 mb-3">Reflection Questions</h4>
                    <ul className="space-y-2 text-gray-300">
                      {moduleContent.activityPrompts.map((prompt: string, index: number) => (
                        <li key={index}>• {prompt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Star Compass Values */}
                {moduleContent?.starCompassValues && moduleContent.starCompassValues.length > 0 && (
                  <div className="bg-purple-900/20 border border-purple-400/30 p-5 rounded-lg">
                    <h4 className="text-purple-400 font-bold text-lg mb-3">Core Values for This Module</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {moduleContent.starCompassValues.map((value: string, index: number) => (
                        <div key={index} className="bg-gray-800/50 p-3 rounded text-center">
                          <span className="text-orange-400 font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
          
          {/* Review Page - Summary of Key Information */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Review</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-900/20 border border-blue-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-400 mb-3">Key Concepts Summary</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-orange-400 font-medium mb-2">The Golden Circle</h5>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• <strong>WHY:</strong> Your purpose, cause, or belief</li>
                      <li>• <strong>HOW:</strong> Your unique process and values</li>
                      <li>• <strong>WHAT:</strong> Your products and services</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-orange-400 font-medium mb-2">Leadership Principles</h5>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• Start with WHY, not WHAT</li>
                      <li>• Inspire through purpose and belief</li>
                      <li>• Build loyalty through shared values</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-900/20 border border-green-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-green-400 mb-3">Module Learning Objectives</h4>
                <ul className="text-gray-300 space-y-2">
                  {moduleContent?.learningPoints?.map((point: string, index: number) => (
                    <li key={index}>• {point}</li>
                  )) || [
                    <li>• Understanding organizational culture as a leadership tool</li>,
                    <li>• Identifying cultural artifacts, values, and assumptions</li>,
                    <li>• Developing strategies for cultural assessment and change</li>,
                    <li>• Building inclusive and adaptive organizational cultures</li>
                  ]}
                </ul>
              </div>
              
              <div className="bg-purple-900/20 border border-purple-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-400 mb-3">Preparation for Phase Activities</h4>
                <p className="text-gray-300 mb-3">
                  The following four phases will guide you through a comprehensive organizational culture assessment and transformation process based on Schein's methodology.
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-gray-800/50 p-3 rounded">
                    <h6 className="text-orange-400 font-medium">Phase 1: Unfreezing</h6>
                    <p className="text-gray-400 text-sm">Create readiness for change</p>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded">
                    <h6 className="text-orange-400 font-medium">Phase 2: Learning</h6>
                    <p className="text-gray-400 text-sm">Acquire new concepts and skills</p>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded">
                    <h6 className="text-orange-400 font-medium">Phase 3: Internalizing</h6>
                    <p className="text-gray-400 text-sm">Develop new identity and relationships</p>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded">
                    <h6 className="text-orange-400 font-medium">Phase 4: Refreezing</h6>
                    <p className="text-gray-400 text-sm">Institutionalize new culture</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Professional Spotlight */}
          {moduleContent?.professional && (
            <ProfessionalSpotlightCard 
              professional={moduleContent.professional} 
              moduleId={module.id} 
            />
          )}

          {/* Phase 1: Unfreezing - Creating Readiness for Change */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Phase 1: Unfreezing - Creating Readiness for Change</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-red-900/20 border border-red-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-red-400 mb-3">Objective</h4>
                <p className="text-gray-300">
                  Create psychological safety and motivation for cultural change by identifying current cultural artifacts, 
                  disconfirming data, and building anxiety about maintaining the status quo.
                </p>
              </div>
              
              <div className="space-y-4">
                <h5 className="text-orange-400 font-semibold">Activity 1.1: Cultural Artifacts Inventory</h5>
                <p className="text-gray-300">Identify and document observable cultural artifacts in your organization:</p>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Input
                      value={newMilestone}
                      onChange={(e) => setNewMilestone(e.target.value)}
                      placeholder="Describe a cultural artifact you observe (e.g., meeting rituals, physical spaces, dress codes)..."
                      className="themed-input flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && addMilestone()}
                    />
                    <Button onClick={addMilestone} className="themed-btn">
                      Add Artifact
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {milestones.slice(0, 5).map((milestone, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                        <span className="flex-1 text-gray-300">{milestone}</span>
                        <button
                          onClick={() => removeMilestone(index)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-900/20 border border-yellow-400/30 p-4 rounded-lg">
                <h5 className="text-yellow-400 font-semibold mb-2">Reflection Questions</h5>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• What do these artifacts tell you about your organization's values?</li>
                  <li>• Which artifacts support or hinder inclusive leadership?</li>
                  <li>• What contradictions do you notice between stated values and observed behaviors?</li>
                </ul>
              </div>
            </CardContent>
          </Card>
          
          {/* Phase 2: Learning New Concepts */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Phase 2: Learning New Concepts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-900/20 border border-blue-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-400 mb-3">Objective</h4>
                <p className="text-gray-300">
                  Develop new mental models and concepts about inclusive organizational culture through 
                  cognitive restructuring and semantic redefinition.
                </p>
              </div>
              
              <div className="space-y-4">
                <h5 className="text-orange-400 font-semibold">Activity 2.1: Values Mapping Exercise</h5>
                <p className="text-gray-300">Map the relationship between espoused values and actual practices:</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-green-400 font-medium mb-2">Espoused Values</h6>
                    <p className="text-gray-400 text-sm mb-2">What your organization officially says it values:</p>
                    <Textarea
                      placeholder="List your organization's stated values and mission..."
                      className="themed-input min-h-24"
                    />
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-orange-400 font-medium mb-2">Observed Practices</h6>
                    <p className="text-gray-400 text-sm mb-2">What behaviors and decisions actually get rewarded:</p>
                    <Textarea
                      placeholder="Describe actual behaviors that get recognized and rewarded..."
                      className="themed-input min-h-24"
                    />
                  </div>
                </div>
              </div>
              
              <div className="bg-green-900/20 border border-green-400/30 p-4 rounded-lg">
                <h5 className="text-green-400 font-semibold mb-2">Integration Questions</h5>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• Where do you see alignment between values and practices?</li>
                  <li>• What gaps exist that could be addressed through inclusive leadership?</li>
                  <li>• How might you redefine certain practices to better reflect inclusive values?</li>
                </ul>
              </div>
            </CardContent>
          </Card>
          
          {/* Phase 3: Internalizing New Concepts */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Phase 3: Internalizing New Concepts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-purple-900/20 border border-purple-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-400 mb-3">Objective</h4>
                <p className="text-gray-300">
                  Develop new identity and relationships by practicing inclusive leadership behaviors 
                  and building new patterns of interaction.
                </p>
              </div>
              
              <div className="space-y-4">
                <h5 className="text-orange-400 font-semibold">Activity 3.1: Inclusive Leadership Identity Development</h5>
                <p className="text-gray-300">Define your personal inclusive leadership identity and action plan:</p>
                
                <div className="space-y-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-blue-400 font-medium mb-2">My Inclusive Leadership Identity</h6>
                    <Textarea
                      placeholder="Describe the inclusive leader you aspire to be. What behaviors, attitudes, and practices will define your leadership?"
                      className="themed-input min-h-32"
                    />
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-green-400 font-medium mb-2">Relationship Building Plan</h6>
                    <Textarea
                      placeholder="How will you build new relationships and strengthen existing ones to support inclusive culture? Consider different stakeholder groups."
                      className="themed-input min-h-32"
                    />
                  </div>
                </div>
              </div>
              
              {teamMembers && teamMembers.length > 0 && (
                <div className="bg-indigo-900/20 border border-indigo-400/30 p-4 rounded-lg">
                  <h5 className="text-indigo-400 font-semibold mb-2">Team Collaboration</h5>
                  <p className="text-gray-300 text-sm mb-3">Share insights with your team members:</p>
                  <div className="flex flex-wrap gap-2">
                    {teamMembers.map((member) => (
                      <span key={member.id} className="px-3 py-1 bg-indigo-600/20 text-indigo-300 rounded-full text-sm">
                        {member.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Phase 4: Refreezing - Institutionalizing New Culture */}
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Phase 4: Refreezing - Institutionalizing New Culture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-900/20 border border-green-400/30 p-4 rounded-lg">
                <h4 className="font-semibold text-green-400 mb-3">Objective</h4>
                <p className="text-gray-300">
                  Create sustainable systems, structures, and processes that embed inclusive leadership 
                  principles into the organizational culture permanently.
                </p>
              </div>
              
              <div className="space-y-4">
                <h5 className="text-orange-400 font-semibold">Activity 4.1: Implementation Roadmap</h5>
                <p className="text-gray-300">Create a concrete plan for institutionalizing inclusive practices:</p>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-red-400 font-medium mb-2">Short-term (1-3 months)</h6>
                    <Textarea
                      placeholder="What can you implement immediately? (policies, practices, behaviors)"
                      className="themed-input min-h-20"
                    />
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-yellow-400 font-medium mb-2">Medium-term (3-12 months)</h6>
                    <Textarea
                      placeholder="What structural changes will support long-term culture change?"
                      className="themed-input min-h-20"
                    />
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h6 className="text-green-400 font-medium mb-2">Long-term (1+ years)</h6>
                    <Textarea
                      placeholder="How will you measure and sustain cultural transformation?"
                      className="themed-input min-h-20"
                    />
                  </div>
                </div>
              </div>
              
              <div className="bg-orange-900/20 border border-orange-400/30 p-4 rounded-lg">
                <h5 className="text-orange-400 font-semibold mb-2">Success Metrics & Accountability</h5>
                <div className="space-y-3">
                  <div>
                    <label className="text-gray-300 text-sm font-medium">How will you measure progress on inclusive culture?</label>
                    <Textarea
                      placeholder="Define specific, measurable indicators of cultural change..."
                      className="themed-input min-h-16 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm font-medium">Who will hold you accountable for these changes?</label>
                    <Input
                      placeholder="Name specific people or groups who will support your accountability..."
                      className="themed-input mt-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Meaningful Readings are now embedded above with full summaries */}

          {/* Enhanced Reflection & Notes with Team Visibility */}
          <ReflectionNotesCard
            reflections={reflections}
            setReflections={setReflections}
            prompts={moduleContent?.reflectionPrompts || ["What insights or questions emerged for you during this module?"]}
            currentUserId={currentUserId}
            starCompassValues={moduleContent?.starCompassValues}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </div>
      );
    }
    
    if (module.id === "1.2") {
      // Module 1.2: Narrative Memory content
      return (
        <div className="space-y-8">
          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Purpose & Objectives</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                This module is designed to help you explore the "why" behind narrative memory and prepare you 
                for the adventure ahead by exploring the courage and inclusive mindset required to begin.
              </p>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-400 mb-2">Key Objectives</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Create an inclusive, heartwarming narrative that authentically represents your team.</li>
                  <li>• Build empathy, belonging, and a shared sense of pride.</li>
                  <li>• Enhance trust and psychological safety through shared stories.</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Video: The Power of Vulnerability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden mb-4">
                <iframe
                  src="https://www.youtube.com/embed/iCvmsMzlF7o"
                  title="Brené Brown - The Power of Vulnerability"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-gray-300">
                Dr. Akande-Bartsch's work highlights the importance of leadership in community building. 
                Now, let's explore the core personal emotion required for that leadership: courage.
              </p>
            </CardContent>
          </Card>

          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Gather Your Memories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                Your journey begins with gathering your memories. This first step is about creating a comprehensive 
                inventory of the significant moments that have shaped your experience.
              </p>
              
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Input
                    value={newMilestone}
                    onChange={(e) => setNewMilestone(e.target.value)}
                    placeholder="A key moment..."
                    className="themed-input flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && addMilestone()}
                  />
                  <Button onClick={addMilestone} className="themed-btn">
                    Add Milestone
                  </Button>
                </div>

                <div className="space-y-2">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                      <span className="flex-1 text-gray-300">{milestone}</span>
                      <button
                        onClick={() => removeMilestone(index)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="content-card border-orange-400/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl gradient-text">Reflection Space</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={reflections}
                onChange={(e) => setReflections(e.target.value)}
                placeholder="Reflect on your journey... What patterns do you notice? How do these moments shape who you are today?"
                className="themed-input min-h-32"
              />
            </CardContent>
          </Card>
        </div>
      );
    }

    // Default content for other modules
    return (
      <div className="space-y-8">
        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="font-serif text-2xl gradient-text">Module Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              {module.description}
            </p>
            <div className="bg-gray-800/50 p-4 rounded-lg">
              <h4 className="font-semibold text-orange-400 mb-2">What You'll Learn</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Core concepts and frameworks</li>
                <li>• Practical tools and techniques</li>
                <li>• Real-world applications</li>
                <li>• Team collaboration strategies</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="font-serif text-2xl gradient-text">Interactive Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-300">
              Engage with the content through this interactive exercise designed to deepen your understanding.
            </p>
            
            <div className="space-y-3">
              <div className="flex gap-3">
                <Input
                  value={newMilestone}
                  onChange={(e) => setNewMilestone(e.target.value)}
                  placeholder="Add your insight or observation..."
                  className="themed-input flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && addMilestone()}
                />
                <Button onClick={addMilestone} className="themed-btn">
                  Add
                </Button>
              </div>

              <div className="space-y-2">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                    <span className="flex-1 text-gray-300">{milestone}</span>
                    <button
                      onClick={() => removeMilestone(index)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="content-card border-orange-400/20">
          <CardHeader>
            <CardTitle className="font-serif text-2xl gradient-text">Reflection & Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={reflections}
              onChange={(e) => setReflections(e.target.value)}
              placeholder="What insights or questions emerged for you during this module?"
              className="themed-input min-h-32"
            />
          </CardContent>
        </Card>
      </div>
    );
  };

  // Determine background theme based on module content
  const getBackgroundTheme = () => {
    // For modules 1.1-4.8, use clean professional theme
    if (module.id.match(/^[1-4]\.[1-8]$/)) {
      return 'professional';
    }
    if (module.id === "1.2" || module.id.includes('pastoral')) {
      return 'pastoral';
    }
    return 'dynamic';
  };

  // Check if this is a professional module (1.1-4.8)
  const isProfessionalModule = module.id.match(/^[1-4]\.[1-8]$/);

  return (
    <>
      {/* Only show unified background for non-professional modules */}
      {!isProfessionalModule && (
        <UnifiedBackground 
          theme={getBackgroundTheme()}
          showPastoralElements={module.id === "1.2" || module.id.includes('pastoral')}
          opacity={0.95}
        />
      )}
      
      <div className="space-y-8 relative z-30">
        {getModuleContent()}

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center sticky bottom-4">
        <Button 
          onClick={handleSave}
          disabled={isSaving}
          className="themed-btn flex items-center gap-2"
        >
          <Save className="h-4 w-4" />
          {isSaving ? "Saving..." : "Save Progress"}
        </Button>
        
        {!isCompleted && (
          <Button 
            onClick={onComplete}
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            Mark Complete
          </Button>
        )}
      </div>

      {isCompleted && (
        <div className="text-center p-4 bg-green-600/20 border border-green-600/30 rounded-lg">
          <div className="flex items-center justify-center gap-2 text-green-400">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Module Completed!</span>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
