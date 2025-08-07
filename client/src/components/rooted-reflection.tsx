import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Sprout, Droplets, TreePine, Send, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiRequest } from "@/lib/queryClient";

interface RootedReflectionProps {
  moduleId?: string;
  onComplete: () => void;
  onCancel: () => void;
}

interface ReflectionCard {
  id: string;
  type: "seed" | "soil" | "water";
  title: string;
  description: string;
  prompts: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

const reflectionCards: ReflectionCard[] = [
  {
    id: "seed",
    type: "seed",
    title: "Seed - Core Values & Identity",
    description: "Explore your fundamental beliefs, values, and identity as a leader.",
    prompts: [
      "What core values guide your leadership decisions?",
      "How do you want to be remembered as a leader?",
      "What aspects of your identity most influence how you lead?",
      "When have you felt most authentic as a leader?",
      "What leadership legacy do you want to create?"
    ],
    icon: Sprout,
    color: "text-green-400",
    bgColor: "bg-green-900/50 border-green-700"
  },
  {
    id: "soil",
    type: "soil",
    title: "Soil - Environment & Context",
    description: "Reflect on your leadership environment, challenges, and the context you operate within.",
    prompts: [
      "What environmental factors most influence your leadership effectiveness?",
      "How does your organizational culture support or challenge your leadership?",
      "What systemic barriers do you encounter in your leadership role?",
      "How do you adapt your leadership style to different contexts?",
      "What resources do you need to grow as a leader?"
    ],
    icon: TreePine,
    color: "text-amber-400",
    bgColor: "bg-amber-900/50 border-amber-700"
  },
  {
    id: "water",
    type: "water",
    title: "Water - Growth & Nourishment",
    description: "Consider what nurtures your growth and how you nurture others in your leadership journey.",
    prompts: [
      "What practices or experiences most nourish your leadership growth?",
      "How do you nurture and develop others as a leader?",
      "What feedback or support has been most valuable for your development?",
      "How do you maintain your energy and passion for leadership?",
      "What new skills or knowledge do you need to cultivate?"
    ],
    icon: Droplets,
    color: "text-blue-400",
    bgColor: "bg-blue-900/50 border-blue-700"
  }
];

export default function RootedReflection({ moduleId, onComplete, onCancel }: RootedReflectionProps) {
  const queryClient = useQueryClient();
  const [selectedCard, setSelectedCard] = useState<string>("seed");
  const [reflections, setReflections] = useState<Record<string, string>>({
    seed: "",
    soil: "",
    water: ""
  });
  const [selectedPrompt, setSelectedPrompt] = useState<Record<string, string>>({
    seed: "",
    soil: "",
    water: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createReflectionMutation = useMutation({
    mutationFn: (reflectionData: any) => apiRequest("/api/reflections", { method: "POST", body: JSON.stringify(reflectionData), headers: { "Content-Type": "application/json" }}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reflections/user"] });
      onComplete();
    },
  });

  const handleReflectionChange = (type: string, value: string) => {
    setReflections(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const handlePromptSelect = (type: string, prompt: string) => {
    setSelectedPrompt(prev => ({
      ...prev,
      [type]: prompt
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Create separate reflection entries for each card type that has content
      const promises = [];
      
      for (const [type, content] of Object.entries(reflections)) {
        if (content.trim()) {
          const card = reflectionCards.find(c => c.type === type);
          promises.push(
            createReflectionMutation.mutateAsync({
              moduleId: moduleId || null,
              framework: "ROOTED",
              type: type.toUpperCase(),
              prompt: selectedPrompt[type] || `${card?.title} reflection`,
              content: content.trim(),
              tags: [type, "rooted", "leadership-reflection"]
            })
          );
        }
      }
      
      await Promise.all(promises);
    } catch (error) {
      // Error creating reflections
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasContent = Object.values(reflections).some(content => content.trim());
  const currentCard = reflectionCards.find(card => card.id === selectedCard)!;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        <Card className="border-green-700 bg-gradient-to-b from-green-900/30 to-gray-900">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-green-400 flex items-center gap-2">
                <Sprout className="h-6 w-6" />
                ROOTED Reflection Framework
              </CardTitle>
              <Button variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-gray-300">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-gray-400 text-sm">
              Reflect on your leadership journey through the ROOTED framework: explore your Seeds (values), 
              Soil (environment), and Water (growth) to cultivate deeper self-awareness.
            </p>
          </CardHeader>

          <CardContent>
            <Tabs value={selectedCard} onValueChange={setSelectedCard} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                {reflectionCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <TabsTrigger 
                      key={card.id} 
                      value={card.id}
                      className="flex items-center gap-2 data-[state=active]:bg-gray-700"
                    >
                      <Icon className={`h-4 w-4 ${card.color}`} />
                      <span className="hidden sm:inline">{card.type.toUpperCase()}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {reflectionCards.map((card) => {
                const Icon = card.icon;
                return (
                  <TabsContent key={card.id} value={card.id} className="space-y-6">
                    <Card className={`${card.bgColor}`}>
                      <CardHeader>
                        <CardTitle className={`${card.color} flex items-center gap-2`}>
                          <Icon className="h-5 w-5" />
                          {card.title}
                        </CardTitle>
                        <p className="text-gray-300 text-sm">{card.description}</p>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Choose a reflection prompt (optional):
                          </label>
                          <Select
                            value={selectedPrompt[card.type]}
                            onValueChange={(value) => handlePromptSelect(card.type, value)}
                          >
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-gray-300">
                              <SelectValue placeholder="Select a prompt to guide your reflection..." />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-700 border-gray-600 max-h-60">
                              {card.prompts.map((prompt, index) => (
                                <SelectItem key={index} value={prompt} className="text-gray-300">
                                  {prompt}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {selectedPrompt[card.type] && (
                          <div className="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50">
                            <p className="text-gray-300 text-sm italic">
                              "{selectedPrompt[card.type]}"
                            </p>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Your reflection:
                          </label>
                          <Textarea
                            value={reflections[card.type]}
                            onChange={(e) => handleReflectionChange(card.type, e.target.value)}
                            placeholder={`Share your thoughts about ${card.title.toLowerCase()}...`}
                            className="bg-gray-700 border-gray-600 text-gray-300 min-h-[120px]"
                          />
                        </div>

                        {reflections[card.type] && (
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={`${card.color} border-current`}>
                              {reflections[card.type].length} characters
                            </Badge>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                );
              })}
            </Tabs>

            {/* Action Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-700">
              <div className="flex items-center gap-2">
                {reflectionCards.map((card) => (
                  <Badge
                    key={card.id}
                    variant={reflections[card.type] ? "default" : "outline"}
                    className={reflections[card.type] ? card.color : "text-gray-500"}
                  >
                    {card.type.toUpperCase()} {reflections[card.type] ? "✓" : ""}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onCancel} className="text-gray-300 border-gray-600">
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!hasContent || isSubmitting}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Saving Reflections..." : "Save Reflections"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}