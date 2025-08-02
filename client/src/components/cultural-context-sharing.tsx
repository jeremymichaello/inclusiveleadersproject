import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Globe, 
  Users, 
  MessageCircle, 
  Heart, 
  Star,
  Plus,
  Eye,
  Share,
  Languages,
  MapPin,
  Compass,
  Lightbulb,
  BookOpen,
  Flag
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const culturalContextSchema = z.object({
  country: z.string().min(1, "Country is required"),
  region: z.string().optional(),
  cultureIdentifier: z.string().optional(),
  languagePreferences: z.object({
    primary: z.string().min(1, "Primary language is required"),
    secondary: z.array(z.string()).optional(),
  }),
  culturalValues: z.object({
    powerDistance: z.number().min(1).max(5).optional(),
    individualismCollectivism: z.number().min(1).max(5).optional(),
    uncertaintyAvoidance: z.number().min(1).max(5).optional(),
    masculinityFemininity: z.number().min(1).max(5).optional(),
    longTermOrientation: z.number().min(1).max(5).optional(),
    indulgenceRestraint: z.number().min(1).max(5).optional(),
  }),
  leadershipStyles: z.object({
    preferredStyles: z.array(z.string()),
    avoidedStyles: z.array(z.string()).optional(),
    adaptabilityLevel: z.number().min(1).max(5).optional(),
  }),
  communicationNorms: z.object({
    directness: z.number().min(1).max(5),
    formalityLevel: z.number().min(1).max(5),
    contextLevel: z.enum(["high", "medium", "low"]),
    nonverbalImportance: z.number().min(1).max(5),
  }),
  sharedPerspectives: z.array(z.object({
    topic: z.string(),
    insight: z.string(),
    example: z.string().optional(),
  })).optional(),
  moduleAdaptations: z.object({
    preferredLearningStyle: z.enum(["visual", "auditory", "kinesthetic", "reading"]),
    groupVsIndividual: z.enum(["group", "individual", "mixed"]),
    feedbackStyle: z.enum(["direct", "indirect", "contextual"]),
  }).optional(),
  isPublic: z.boolean().default(false),
});

type CulturalContextFormData = z.infer<typeof culturalContextSchema>;

export function CulturalContextSharing() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [selectedContext, setSelectedContext] = useState<any>(null);

  const form = useForm<CulturalContextFormData>({
    resolver: zodResolver(culturalContextSchema),
    defaultValues: {
      languagePreferences: {
        primary: "",
        secondary: [],
      },
      culturalValues: {},
      leadershipStyles: {
        preferredStyles: [],
        avoidedStyles: [],
      },
      communicationNorms: {
        directness: 3,
        formalityLevel: 3,
        contextLevel: "medium",
        nonverbalImportance: 3,
      },
      isPublic: false,
    },
  });

  const { data: myContext } = useQuery({
    queryKey: ['/api/cultural-context'],
    queryFn: async () => {
      const response = await fetch('/api/cultural-context');
      if (!response.ok) throw new Error('Failed to fetch cultural context');
      return response.json();
    },
  });

  const { data: publicContexts } = useQuery({
    queryKey: ['/api/cultural-contexts/public'],
    queryFn: async () => {
      const response = await fetch('/api/cultural-contexts/public');
      if (!response.ok) throw new Error('Failed to fetch public contexts');
      return response.json();
    },
  });

  const createOrUpdateContext = useMutation({
    mutationFn: async (data: CulturalContextFormData) => {
      const url = myContext ? '/api/cultural-context' : '/api/cultural-context';
      const method = myContext ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to save cultural context');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Cultural context saved successfully!" });
      queryClient.invalidateQueries({ queryKey: ['/api/cultural-context'] });
      queryClient.invalidateQueries({ queryKey: ['/api/cultural-contexts/public'] });
      setIsCreating(false);
    },
    onError: () => {
      toast({ title: "Failed to save cultural context", variant: "destructive" });
    },
  });

  const onSubmit = (data: CulturalContextFormData) => {
    createOrUpdateContext.mutate(data);
  };

  const countries = [
    "United States", "Canada", "United Kingdom", "Germany", "France", "Japan", 
    "China", "India", "Brazil", "Australia", "Mexico", "South Korea", "Spain", 
    "Italy", "Netherlands", "Sweden", "Norway", "Denmark", "Finland", "Other"
  ];

  const leadershipStyleOptions = [
    "Transformational", "Transactional", "Servant", "Authentic", "Democratic",
    "Autocratic", "Laissez-faire", "Coaching", "Pacesetting", "Affiliative",
    "Commanding", "Visionary", "Collaborative", "Situational"
  ];

  const getCountryFlag = (country: string) => {
    const flagEmojis: Record<string, string> = {
      "United States": "🇺🇸",
      "Canada": "🇨🇦",
      "United Kingdom": "🇬🇧",
      "Germany": "🇩🇪",
      "France": "🇫🇷",
      "Japan": "🇯🇵",
      "China": "🇨🇳",
      "India": "🇮🇳",
      "Brazil": "🇧🇷",
      "Australia": "🇦🇺",
      "Mexico": "🇲🇽",
      "South Korea": "🇰🇷",
      "Spain": "🇪🇸",
      "Italy": "🇮🇹",
      "Netherlands": "🇳🇱",
      "Sweden": "🇸🇪",
      "Norway": "🇳🇴",
      "Denmark": "🇩🇰",
      "Finland": "🇫🇮",
    };
    return flagEmojis[country] || "🌍";
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Globe className="h-8 w-8" />
            Cultural Context Sharing
          </h1>
          <p className="text-muted-foreground">
            Share your cultural perspective and learn from others around the world
          </p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {myContext ? "Update My Context" : "Share My Context"}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Cultural Context Profile</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="basic">Basic Info</TabsTrigger>
                    <TabsTrigger value="values">Cultural Values</TabsTrigger>
                    <TabsTrigger value="leadership">Leadership</TabsTrigger>
                    <TabsTrigger value="communication">Communication</TabsTrigger>
                  </TabsList>

                  <TabsContent value="basic" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select your country" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {countries.map((country) => (
                                  <SelectItem key={country} value={country}>
                                    <div className="flex items-center gap-2">
                                      <span>{getCountryFlag(country)}</span>
                                      {country}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="region"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region/State (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., California, Bavaria" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="languagePreferences.primary"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary Language</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., English, Spanish, Mandarin" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TabsContent>

                  <TabsContent value="values" className="space-y-4">
                    <p className="text-sm text-muted-foreground mb-4">
                      Rate these cultural dimensions on a scale of 1-5 (1 = Low, 5 = High)
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="culturalValues.powerDistance"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Power Distance</FormLabel>
                            <p className="text-xs text-muted-foreground">
                              Acceptance of hierarchical differences
                            </p>
                            <Select onValueChange={(v) => field.onChange(parseInt(v))} value={field.value?.toString()}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {[1, 2, 3, 4, 5].map((level) => (
                                  <SelectItem key={level} value={level.toString()}>
                                    Level {level}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="culturalValues.individualismCollectivism"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Individualism vs Collectivism</FormLabel>
                            <p className="text-xs text-muted-foreground">
                              Focus on individual vs group goals
                            </p>
                            <Select onValueChange={(v) => field.onChange(parseInt(v))} value={field.value?.toString()}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {[1, 2, 3, 4, 5].map((level) => (
                                  <SelectItem key={level} value={level.toString()}>
                                    Level {level}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="leadership" className="space-y-4">
                    <FormField
                      control={form.control}
                      name="leadershipStyles.preferredStyles"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Leadership Styles</FormLabel>
                          <p className="text-xs text-muted-foreground mb-2">
                            Select styles that resonate with your cultural background
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {leadershipStyleOptions.map((style) => (
                              <div key={style} className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  id={style}
                                  checked={field.value?.includes(style) || false}
                                  onChange={(e) => {
                                    const current = field.value || [];
                                    if (e.target.checked) {
                                      field.onChange([...current, style]);
                                    } else {
                                      field.onChange(current.filter((s) => s !== style));
                                    }
                                  }}
                                  className="rounded"
                                />
                                <label htmlFor={style} className="text-sm">
                                  {style}
                                </label>
                              </div>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TabsContent>

                  <TabsContent value="communication" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="communicationNorms.directness"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Communication Directness (1-5)</FormLabel>
                            <Select onValueChange={(v) => field.onChange(parseInt(v))} value={field.value?.toString()}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">1 - Very Indirect</SelectItem>
                                <SelectItem value="2">2 - Somewhat Indirect</SelectItem>
                                <SelectItem value="3">3 - Balanced</SelectItem>
                                <SelectItem value="4">4 - Somewhat Direct</SelectItem>
                                <SelectItem value="5">5 - Very Direct</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="communicationNorms.contextLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Context Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Low Context</SelectItem>
                                <SelectItem value="medium">Medium Context</SelectItem>
                                <SelectItem value="high">High Context</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="isPublic"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">Share Publicly</FormLabel>
                            <p className="text-sm text-muted-foreground">
                              Allow others to learn from your cultural perspective
                            </p>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </TabsContent>
                </Tabs>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={createOrUpdateContext.isPending}
                    className="flex-1"
                  >
                    {createOrUpdateContext.isPending ? "Saving..." : "Save Cultural Context"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsCreating(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explore">Explore Perspectives</TabsTrigger>
          <TabsTrigger value="insights">Cultural Insights</TabsTrigger>
          <TabsTrigger value="my-context">My Context</TabsTrigger>
        </TabsList>

        <TabsContent value="explore" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {publicContexts?.map((context: any) => (
              <Card key={context.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-2xl">{getCountryFlag(context.country)}</div>
                    <div>
                      <h4 className="font-medium">{context.country}</h4>
                      {context.region && (
                        <p className="text-sm text-muted-foreground">{context.region}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Languages className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{context.languagePreferences?.primary}</span>
                    </div>
                    
                    {context.leadershipStyles?.preferredStyles?.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {context.leadershipStyles.preferredStyles.slice(0, 3).map((style: string) => (
                          <Badge key={style} variant="secondary" className="text-xs">
                            {style}
                          </Badge>
                        ))}
                        {context.leadershipStyles.preferredStyles.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{context.leadershipStyles.preferredStyles.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedContext(context)}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>Public</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Compass className="h-5 w-5" />
                  Global Leadership Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Collaborative Leadership</span>
                    <Badge>Trending</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Servant Leadership</span>
                    <Badge variant="secondary">Growing</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Authentic Leadership</span>
                    <Badge variant="outline">Popular</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Cultural Learning Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <p className="text-sm font-medium mb-1">Communication Styles</p>
                  <p className="text-xs text-muted-foreground">
                    High-context cultures rely more on non-verbal cues and implicit understanding.
                  </p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-sm font-medium mb-1">Leadership Approaches</p>
                  <p className="text-xs text-muted-foreground">
                    Power distance influences how authority and decision-making are structured.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="my-context" className="space-y-6">
          {myContext ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getCountryFlag(myContext.country)}
                  My Cultural Context
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Location</h4>
                    <p className="text-sm text-muted-foreground">
                      {myContext.country}
                      {myContext.region && `, ${myContext.region}`}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Primary Language</h4>
                    <p className="text-sm text-muted-foreground">
                      {myContext.languagePreferences?.primary}
                    </p>
                  </div>
                </div>
                
                {myContext.leadershipStyles?.preferredStyles?.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Preferred Leadership Styles</h4>
                    <div className="flex flex-wrap gap-2">
                      {myContext.leadershipStyles.preferredStyles.map((style: string) => (
                        <Badge key={style} variant="secondary">
                          {style}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Globe className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">Share Your Cultural Context</h3>
                <p className="text-muted-foreground mb-4">
                  Help others understand your cultural perspective and learn from diverse backgrounds.
                </p>
                <Button onClick={() => setIsCreating(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create My Context
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Context Detail Modal */}
      {selectedContext && (
        <Dialog open={!!selectedContext} onOpenChange={() => setSelectedContext(null)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getCountryFlag(selectedContext.country)}
                Cultural Context from {selectedContext.country}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Location</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedContext.country}
                    {selectedContext.region && `, ${selectedContext.region}`}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Primary Language</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedContext.languagePreferences?.primary}
                  </p>
                </div>
              </div>
              
              {selectedContext.leadershipStyles?.preferredStyles?.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Leadership Styles</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedContext.leadershipStyles.preferredStyles.map((style: string) => (
                      <Badge key={style} variant="secondary">
                        {style}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}