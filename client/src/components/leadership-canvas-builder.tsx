import { useState, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Palette, 
  Share2, 
  Save, 
  Download, 
  Users, 
  Target, 
  Lightbulb,
  Plus,
  Minus,
  Move,
  RotateCcw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";

const leadershipCanvasSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  description: z.string().optional(),
  canvasType: z.enum(["personal", "team_comparison", "development_plan"]),
  canvasData: z.object({
    elements: z.array(z.object({
      id: z.string(),
      type: z.enum(["strength", "challenge", "goal", "value", "trait", "connection"]),
      content: z.string(),
      position: z.object({ x: z.number(), y: z.number() }),
      color: z.string().optional(),
      size: z.enum(["small", "medium", "large"]).default("medium"),
    })),
    connections: z.array(z.object({
      from: z.string(),
      to: z.string(),
      type: z.enum(["synergy", "tension", "development", "support"]),
      strength: z.number().min(1).max(5).default(3),
    })).optional(),
  }),
  visualStyle: z.object({
    theme: z.enum(["minimal", "vibrant", "professional", "creative"]).default("professional"),
    colorPalette: z.array(z.string()).optional(),
    layout: z.enum(["grid", "circular", "organic", "hierarchical"]).default("organic"),
  }).optional(),
  developmentGoals: z.array(z.object({
    goal: z.string(),
    timeline: z.string(),
    metrics: z.array(z.string()).optional(),
  })).optional(),
});

type LeadershipCanvasFormData = z.infer<typeof leadershipCanvasSchema>;

interface CanvasElement {
  id: string;
  type: "strength" | "challenge" | "goal" | "value" | "trait" | "connection";
  content: string;
  position: { x: number; y: number };
  color?: string;
  size: "small" | "medium" | "large";
}

export function LeadershipCanvasBuilder() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [canvasElements, setCanvasElements] = useState<CanvasElement[]>([]);
  const [isSharing, setIsSharing] = useState(false);

  const form = useForm<LeadershipCanvasFormData>({
    resolver: zodResolver(leadershipCanvasSchema),
    defaultValues: {
      canvasType: "personal",
      canvasData: { elements: [] },
      visualStyle: {
        theme: "professional",
        layout: "organic",
      },
    },
  });

  const { data: existingCanvases } = useQuery({
    queryKey: ['/api/leadership-canvas'],
    queryFn: async () => {
      const response = await fetch('/api/leadership-canvas');
      if (!response.ok) throw new Error('Failed to fetch canvases');
      return response.json();
    },
  });

  const createCanvas = useMutation({
    mutationFn: async (data: LeadershipCanvasFormData) => {
      const response = await fetch('/api/leadership-canvas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create leadership canvas');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Leadership canvas created successfully!" });
      queryClient.invalidateQueries({ queryKey: ['/api/leadership-canvas'] });
    },
    onError: () => {
      toast({ title: "Failed to create leadership canvas", variant: "destructive" });
    },
  });

  const addElement = useCallback((type: CanvasElement['type']) => {
    const newElement: CanvasElement = {
      id: `element-${Date.now()}`,
      type,
      content: `New ${type}`,
      position: { 
        x: Math.random() * 600 + 50, 
        y: Math.random() * 400 + 50 
      },
      size: "medium",
      color: getTypeColor(type),
    };
    
    setCanvasElements(prev => [...prev, newElement]);
  }, []);

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setCanvasElements(prev => 
      prev.map(el => el.id === id ? { ...el, ...updates } : el)
    );
  }, []);

  const removeElement = useCallback((id: string) => {
    setCanvasElements(prev => prev.filter(el => el.id !== id));
    setSelectedElement(null);
  }, []);

  const handleElementDrag = useCallback((id: string, position: { x: number; y: number }) => {
    updateElement(id, { position });
  }, [updateElement]);

  const onSubmit = (data: LeadershipCanvasFormData) => {
    const canvasWithElements = {
      ...data,
      canvasData: {
        ...data.canvasData,
        elements: canvasElements,
      },
    };
    createCanvas.mutate(canvasWithElements);
  };

  const getTypeColor = (type: CanvasElement['type']) => {
    const colors = {
      strength: "#10B981",
      challenge: "#F59E0B",
      goal: "#8B5CF6",
      value: "#06B6D4",
      trait: "#EC4899",
      connection: "#6B7280",
    };
    return colors[type];
  };

  const getTypeIcon = (type: CanvasElement['type']) => {
    const icons = {
      strength: "💪",
      challenge: "🎯",
      goal: "🚀",
      value: "💎",
      trait: "✨",
      connection: "🔗",
    };
    return icons[type];
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Palette className="h-6 w-6" />
                Leadership Canvas Builder
              </CardTitle>
              <p className="text-muted-foreground">
                Create visual maps of your leadership style and development goals
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsSharing(!isSharing)}
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="builder" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="builder">Canvas Builder</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="gallery">My Canvases</TabsTrigger>
            </TabsList>

            <TabsContent value="builder" className="space-y-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Canvas Title</FormLabel>
                          <FormControl>
                            <Input placeholder="My Leadership Canvas" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="canvasType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Canvas Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="personal">Personal Canvas</SelectItem>
                              <SelectItem value="team_comparison">Team Comparison</SelectItem>
                              <SelectItem value="development_plan">Development Plan</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="visualStyle.theme"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Visual Theme</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="minimal">Minimal</SelectItem>
                              <SelectItem value="vibrant">Vibrant</SelectItem>
                              <SelectItem value="professional">Professional</SelectItem>
                              <SelectItem value="creative">Creative</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Element Palette */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-3">Add Elements</h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { type: "strength", label: "Strength" },
                        { type: "challenge", label: "Challenge" },
                        { type: "goal", label: "Goal" },
                        { type: "value", label: "Value" },
                        { type: "trait", label: "Trait" },
                        { type: "connection", label: "Connection" },
                      ].map(({ type, label }) => (
                        <Button
                          key={type}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => addElement(type as CanvasElement['type'])}
                          className="flex items-center gap-2"
                        >
                          <span>{getTypeIcon(type as CanvasElement['type'])}</span>
                          {label}
                          <Plus className="h-3 w-3" />
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Canvas Area */}
                  <div 
                    ref={canvasRef}
                    className="relative border-2 border-dashed border-muted rounded-lg bg-muted/20 h-96 overflow-hidden"
                    style={{ minHeight: "500px" }}
                  >
                    {canvasElements.length === 0 ? (
                      <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        <div className="text-center">
                          <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p className="text-lg">Start building your leadership canvas</p>
                          <p className="text-sm">Add elements from the palette above</p>
                        </div>
                      </div>
                    ) : (
                      canvasElements.map((element) => (
                        <div
                          key={element.id}
                          className={`
                            absolute cursor-move select-none transition-all duration-200
                            ${selectedElement === element.id ? 'ring-2 ring-primary shadow-lg scale-105' : ''}
                            ${element.size === 'small' ? 'text-xs p-2' : 
                              element.size === 'large' ? 'text-base p-4' : 'text-sm p-3'}
                          `}
                          style={{
                            left: element.position.x,
                            top: element.position.y,
                            backgroundColor: element.color,
                            color: 'white',
                            borderRadius: '8px',
                            maxWidth: '200px',
                            minWidth: '100px',
                          }}
                          onClick={() => setSelectedElement(element.id)}
                          onDoubleClick={() => {
                            const newContent = prompt('Edit content:', element.content);
                            if (newContent) updateElement(element.id, { content: newContent });
                          }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs opacity-80 font-medium">
                              {getTypeIcon(element.type)} {element.type}
                            </span>
                            {selectedElement === element.id && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeElement(element.id);
                                }}
                                className="text-white/80 hover:text-white text-xs"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                          <div className="font-medium leading-tight">
                            {element.content}
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Selected Element Controls */}
                  {selectedElement && (
                    <Card>
                      <CardContent className="pt-4">
                        <h4 className="font-medium mb-3">Edit Selected Element</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => updateElement(selectedElement, { size: "small" })}
                          >
                            Small
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => updateElement(selectedElement, { size: "medium" })}
                          >
                            Medium
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => updateElement(selectedElement, { size: "large" })}
                          >
                            Large
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeElement(selectedElement)}
                          >
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      disabled={createCanvas.isPending}
                      className="flex-1"
                    >
                      {createCanvas.isPending ? (
                        <div className="flex items-center gap-2">
                          <RotateCcw className="h-4 w-4 animate-spin" />
                          Saving Canvas...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Save className="h-4 w-4" />
                          Save Canvas
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="templates">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Template previews would go here */}
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Leadership Strengths Map</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Focus on identifying and connecting your core leadership strengths
                    </p>
                    <Badge variant="secondary">Template</Badge>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="gallery">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {existingCanvases?.map((canvas: any) => (
                  <Card key={canvas.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">{canvas.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {canvas.description || "No description"}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{canvas.canvasType}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(canvas.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}