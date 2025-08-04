import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Save, Download } from "lucide-react";
import type { Module, UserProgress } from "@shared/schema";
import MicroLearningObjectives from "@/components/micro-learning-objectives";
import UnifiedBackground from "@/components/unified-background";
import EducatorSpotlightCard from "@/components/educator-spotlight-card";
import ProfessionalSpotlightCard from "@/components/professional-spotlight-card";
import MeaningfulReadingsCard from "@/components/meaningful-readings-card";
import InteractiveActivityCard from "@/components/interactive-activity-card";
import ReflectionNotesCard from "@/components/reflection-notes-card";
import ModuleNarrativeCard from "@/components/module-narrative-card";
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
      // Placeholder for PDF export functionality
      toast({
        title: "PDF Export",
        description: "PDF export functionality will be available soon.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export PDF. Please try again.",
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

          {/* Module Narrative Content */}
          {moduleContent?.narrativeContent && (
            <ModuleNarrativeCard 
              narrativeContent={moduleContent.narrativeContent} 
              moduleId={module.id} 
            />
          )}

          {/* Educator Spotlight */}
          {moduleContent?.educator && (
            <EducatorSpotlightCard 
              educator={moduleContent.educator} 
              moduleId={module.id} 
            />
          )}
          
          {/* Module Overview Card */}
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

          {/* Professional Spotlight */}
          {moduleContent?.professional && (
            <ProfessionalSpotlightCard 
              professional={moduleContent.professional} 
              moduleId={module.id} 
            />
          )}

          {/* Interactive Activity with Team Requirements */}
          <InteractiveActivityCard
            title="Interactive Activity"
            description={moduleContent?.activityDescription || "Engage with the content through this interactive exercise designed to deepen your understanding."}
            prompts={moduleContent?.activityPrompts || []}
            milestones={milestones}
            setMilestones={setMilestones}
            teamMembers={teamMembers}
            currentUserId={currentUserId}
            onAddMilestone={addMilestone}
            onRemoveMilestone={removeMilestone}
            starCompassValues={moduleContent?.starCompassValues}
          />

          {/* Meaningful Readings */}
          {moduleContent?.readings && moduleContent.readings.length > 0 && (
            <MeaningfulReadingsCard 
              readings={moduleContent.readings} 
              moduleId={module.id} 
            />
          )}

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
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                <p className="text-gray-400">
                  <a href="https://www.youtube.com/watch?v=iCvmsMzlF7o" target="_blank" rel="noopener noreferrer" 
                     className="text-orange-400 hover:text-orange-300 underline">
                    Watch: Brené Brown - The Power of Vulnerability
                  </a>
                </p>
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
