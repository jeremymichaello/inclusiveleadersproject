import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Calendar, Clock, Gift, Target, MessageSquare, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const timeCapsuleSchema = z.object({
  type: z.enum(["future_message", "goal_tracker", "milestone_celebration", "growth_documentation"]),
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  content: z.string().min(1, "Content is required"),
  recipientId: z.string().optional(),
  teamId: z.string().optional(),
  moduleId: z.string().optional(),
  scheduledFor: z.string().min(1, "Scheduled date is required"),
  deliveryMethod: z.enum(["platform", "email", "notification"]).default("platform"),
  goalData: z.object({
    targetDate: z.string().optional(),
    milestones: z.array(z.string()).optional(),
    successMetrics: z.array(z.string()).optional(),
  }).optional(),
  celebrationData: z.object({
    achievementType: z.string().optional(),
    celebrationMessage: z.string().optional(),
    shareWithTeam: z.boolean().optional(),
  }).optional(),
});

type TimeCapsuleFormData = z.infer<typeof timeCapsuleSchema>;

interface TimeCapsuleCreatorProps {
  onClose?: () => void;
  initialData?: Partial<TimeCapsuleFormData>;
}

export function TimeCapsuleCreator({ onClose, initialData }: TimeCapsuleCreatorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);

  const form = useForm<TimeCapsuleFormData>({
    resolver: zodResolver(timeCapsuleSchema),
    defaultValues: {
      type: "future_message",
      deliveryMethod: "platform",
      ...initialData,
    },
  });

  const createTimeCapsule = useMutation({
    mutationFn: async (data: TimeCapsuleFormData) => {
      const response = await fetch('/api/time-capsules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          scheduledFor: new Date(data.scheduledFor).toISOString(),
        }),
      });
      if (!response.ok) throw new Error('Failed to create time capsule');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Time capsule created successfully!" });
      queryClient.invalidateQueries({ queryKey: ['/api/time-capsules'] });
      onClose?.();
    },
    onError: () => {
      toast({ title: "Failed to create time capsule", variant: "destructive" });
    },
  });

  const onSubmit = (data: TimeCapsuleFormData) => {
    createTimeCapsule.mutate(data);
  };

  const selectedType = form.watch("type");

  const typeIcons = {
    future_message: MessageSquare,
    goal_tracker: Target,
    milestone_celebration: Gift,
    growth_documentation: User,
  };

  const TypeIcon = typeIcons[selectedType];

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-primary/10">
            <TypeIcon className="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl">Create Time Capsule</CardTitle>
        <p className="text-muted-foreground">
          Send messages to your future self or track goals over time
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time Capsule Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select capsule type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="future_message">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Future Message
                        </div>
                      </SelectItem>
                      <SelectItem value="goal_tracker">
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Goal Tracker
                        </div>
                      </SelectItem>
                      <SelectItem value="milestone_celebration">
                        <div className="flex items-center gap-2">
                          <Gift className="h-4 w-4" />
                          Milestone Celebration
                        </div>
                      </SelectItem>
                      <SelectItem value="growth_documentation">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Growth Documentation
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="What's this time capsule about?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={
                        selectedType === "future_message"
                          ? "Write a message to your future self..."
                          : selectedType === "goal_tracker"
                          ? "Describe your goal and what you want to achieve..."
                          : selectedType === "milestone_celebration"
                          ? "What milestone are you celebrating?"
                          : "Document your current growth and insights..."
                      }
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="scheduledFor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Delivery Date
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="datetime-local"
                        min={new Date().toISOString().slice(0, 16)}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="deliveryMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Method</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="platform">Platform Notification</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="notification">Push Notification</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {selectedType === "goal_tracker" && (
              <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                <h4 className="font-medium flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Goal Tracking Details
                </h4>
                <FormField
                  control={form.control}
                  name="goalData.targetDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Achievement Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {selectedType === "milestone_celebration" && (
              <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                <h4 className="font-medium flex items-center gap-2">
                  <Gift className="h-4 w-4" />
                  Celebration Details
                </h4>
                <FormField
                  control={form.control}
                  name="celebrationData.achievementType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Achievement Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Module Completion, Leadership Milestone" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={createTimeCapsule.isPending}
                className="flex-1"
              >
                {createTimeCapsule.isPending ? (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 animate-spin" />
                    Creating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Gift className="h-4 w-4" />
                    Create Time Capsule
                  </div>
                )}
              </Button>
              {onClose && (
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}