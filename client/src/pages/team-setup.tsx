import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Users, UserPlus, CheckCircle, ArrowRight } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const teamFormSchema = z.object({
  teamName: z.string().min(2, "Team name must be at least 2 characters"),
});

const memberFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

type TeamFormData = z.infer<typeof teamFormSchema>;
type MemberFormData = z.infer<typeof memberFormSchema>;

export default function TeamSetup() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"create-team" | "add-members" | "complete">("create-team");
  const [teamId, setTeamId] = useState<string | null>(null);
  const [teamCode, setTeamCode] = useState<string | null>(null);
  const [teamMembers, setTeamMembers] = useState<MemberFormData[]>([]);
  const { toast } = useToast();

  // Check if user already has a team
  const { data: userTeams, isLoading: isLoadingTeams, error: teamsError } = useQuery({
    queryKey: ["/api/teams/my"],
    queryFn: async () => {
      const response = await apiRequest("/api/teams/my");
      return response || [];
    },
    retry: false,
  });

  // Redirect if user already has a team
  useEffect(() => {
    if (!isLoadingTeams && userTeams && Array.isArray(userTeams) && userTeams.length > 0) {
      setLocation("/dashboard");
    }
  }, [userTeams, setLocation, isLoadingTeams]);

  // Create team mutation
  const createTeamMutation = useMutation({
    mutationFn: async (data: TeamFormData) => {
      return apiRequest("/api/teams", {
        method: "POST",
        body: JSON.stringify({ name: data.teamName }),
      });
    },
    onSuccess: (data) => {
      setTeamId(data.id);
      setTeamCode(data.code);
      setStep("add-members");
    },
  });

  // Team form
  const teamForm = useForm<TeamFormData>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: {
      teamName: "",
    },
  });

  // Member form
  const memberForm = useForm<MemberFormData>({
    resolver: zodResolver(memberFormSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
    },
  });

  const handleCreateTeam = (data: TeamFormData) => {
    createTeamMutation.mutate(data);
  };

  const handleAddMember = (data: MemberFormData) => {
    setTeamMembers([...teamMembers, data]);
    memberForm.reset();
    toast({
      title: "Team member added",
      description: `${data.firstName} ${data.lastName} will receive an invite code.`,
    });
  };

  const handleComplete = () => {
    setStep("complete");
    setTimeout(() => {
      setLocation("/dashboard");
    }, 2000);
  };

  const handleSkip = () => {
    setLocation("/dashboard");
  };

  // Show loading state while checking teams
  if (isLoadingTeams) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If there's an error, show it
  if (teamsError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading teams. Please refresh the page.</p>
        </div>
      </div>
    );
  }

  // If user already has a team, show nothing (redirect will happen via useEffect)
  if (userTeams && Array.isArray(userTeams) && userTeams.length > 0) {
    return null;
  }

  return (
    <div className="min-h-screen overflow-auto custom-vertical-scrollbar bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Team Setup</h1>
          <p className="text-gray-600">
            Create your team and invite members to join your leadership journey
          </p>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center ${step === "create-team" ? "text-blue-600" : "text-gray-400"}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === "create-team" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}>
                1
              </div>
              <span className="ml-2 font-medium">Create Team</span>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400" />
            <div className={`flex items-center ${step === "add-members" ? "text-blue-600" : "text-gray-400"}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === "add-members" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}>
                2
              </div>
              <span className="ml-2 font-medium">Add Members</span>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400" />
            <div className={`flex items-center ${step === "complete" ? "text-green-600" : "text-gray-400"}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === "complete" ? "bg-green-600 text-white" : "bg-gray-200"
              }`}>
                <CheckCircle className="h-5 w-5" />
              </div>
              <span className="ml-2 font-medium">Complete</span>
            </div>
          </div>
        </div>

        {/* Step 1: Create Team */}
        {step === "create-team" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Create Your Team
              </CardTitle>
              <CardDescription>
                Give your team a name to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...teamForm}>
                <form onSubmit={teamForm.handleSubmit(handleCreateTeam)} className="space-y-4">
                  <FormField
                    control={teamForm.control}
                    name="teamName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Team Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Leadership Excellence Team" {...field} />
                        </FormControl>
                        <FormDescription>
                          Choose a name that represents your team's goals
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={createTeamMutation.isPending}
                      className="flex-1"
                    >
                      {createTeamMutation.isPending ? "Creating..." : "Create Team"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSkip}
                    >
                      Skip for now
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Add Members */}
        {step === "add-members" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5" />
                Add Team Members
              </CardTitle>
              <CardDescription>
                Invite team members by entering their details. They'll receive the team code: 
                <Badge variant="secondary" className="ml-2">{teamCode}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              {teamMembers.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Team Members</h3>
                  <div className="space-y-2">
                    {teamMembers.map((member, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{member.firstName} {member.lastName}</p>
                          <p className="text-sm text-gray-600">{member.email}</p>
                        </div>
                        <Badge variant="outline">Invite pending</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Form {...memberForm}>
                <form onSubmit={memberForm.handleSubmit(handleAddMember)} className="space-y-4">
                  <FormField
                    control={memberForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="member@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={memberForm.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={memberForm.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button type="submit" variant="outline" className="flex-1">
                      Add Another Member
                    </Button>
                    <Button
                      type="button"
                      onClick={handleComplete}
                      className="flex-1"
                    >
                      Complete Setup
                    </Button>
                  </div>
                </form>
              </Form>

              <Alert className="mt-4">
                <AlertDescription>
                  Team members will need the team code <strong>{teamCode}</strong> and a valid invite code to join.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Complete */}
        {step === "complete" && (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Team Setup Complete!</h2>
              <p className="text-gray-600 mb-4">
                Your team has been created successfully. Redirecting to dashboard...
              </p>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Team Code: {teamCode}
              </Badge>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}