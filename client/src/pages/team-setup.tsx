import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Starfield from "@/components/starfield";
import { Users, User, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function TeamSetup() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedOption, setSelectedOption] = useState<"create" | "join" | "individual" | null>(null);
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");
  const [teamCode, setTeamCode] = useState("");

  // Check if user already has teams - if so, redirect to dashboard
  const { data: teams = [] } = useQuery<any[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
  });

  // Redirect to dashboard if user already has teams
  if (teams.length > 0) {
    setLocation("/");
    return null;
  }

  const createTeamMutation = useMutation({
    mutationFn: async (teamData: { name: string; description: string }) => {
      return await apiRequest("POST", "/api/teams", teamData);
    },
    onSuccess: (team) => {
      toast({
        title: "Team Created Successfully!",
        description: `Your team code is: ${(team as any)?.code || 'Generated'}. Share this with your colleagues to invite them.`,
      });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create team. Please try again.",
        variant: "destructive",
      });
    },
  });

  const joinTeamMutation = useMutation({
    mutationFn: async (code: string) => {
      return await apiRequest("POST", "/api/teams/join", { code });
    },
    onSuccess: () => {
      toast({
        title: "Successfully Joined Team!",
        description: "Welcome to your team. You can now collaborate with your colleagues.",
      });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join team. Please check the code and try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamName.trim()) {
      createTeamMutation.mutate({
        name: teamName.trim(),
        description: description.trim(),
      });
    }
  };

  const handleJoinTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamCode.trim()) {
      joinTeamMutation.mutate(teamCode.trim().toUpperCase());
    }
  };

  const handleIndividualLearning = () => {
    console.log('Individual learning button clicked');
    toast({
      title: "Individual Learning Selected",
      description: "You can always create or join a team later from your dashboard.",
    });
    // Set individual learning flag and redirect to dashboard
    localStorage.setItem('individualLearning', 'true');
    console.log('Navigating to dashboard...');
    setLocation("/dashboard");
  };

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-6">
              Welcome, {(user as any)?.firstName || user?.name || 'Leader'}!
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              How would you like to experience your leadership journey?
            </p>
          </div>

          {!selectedOption && (
            <div className="grid md:grid-cols-3 gap-8">
              {/* Create Team Option */}
              <div 
                onClick={() => setSelectedOption("create")}
                className="content-card p-8 text-center cursor-pointer hover:border-orange-400 transition-all group"
              >
                <div className="w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-gray-900" />
                </div>
                <h3 className="font-serif text-2xl font-bold gradient-text mb-4">Create Team</h3>
                <p className="text-gray-300 mb-6">
                  Start a new team and invite colleagues to learn together. You'll become the team leader.
                </p>
                <div className="text-orange-400 font-medium">
                  Get Team Code → Share with Others
                </div>
              </div>

              {/* Join Team Option */}
              <div 
                onClick={() => setSelectedOption("join")}
                className="content-card p-8 text-center cursor-pointer hover:border-orange-400 transition-all group"
              >
                <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <ArrowRight className="h-8 w-8 text-gray-900" />
                </div>
                <h3 className="font-serif text-2xl font-bold gradient-text mb-4">Join Team</h3>
                <p className="text-gray-300 mb-6">
                  Have a team code? Join your colleagues who are already on their leadership journey.
                </p>
                <div className="text-orange-400 font-medium">
                  Enter Team Code → Join Instantly
                </div>
              </div>

              {/* Individual Option */}
              <div 
                onClick={() => setSelectedOption("individual")}
                className="content-card p-8 text-center cursor-pointer hover:border-orange-400 transition-all group"
              >
                <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <User className="h-8 w-8 text-gray-900" />
                </div>
                <h3 className="font-serif text-2xl font-bold gradient-text mb-4">Learn Solo</h3>
                <p className="text-gray-300 mb-6">
                  Start your individual journey now. You can always create or join a team later.
                </p>
                <div className="text-orange-400 font-medium">
                  Begin Learning → Create Team Later
                </div>
              </div>
            </div>
          )}

          {/* Create Team Form */}
          {selectedOption === "create" && (
            <div className="content-card p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <h2 className="font-serif text-2xl font-bold gradient-text mb-2">Create Your Team</h2>
                <p className="text-gray-300">Set up your leadership learning team</p>
              </div>
              
              <form onSubmit={handleCreateTeam} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Team Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., Marketing Leadership Team"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="themed-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description (Optional)
                  </label>
                  <Input
                    type="text"
                    placeholder="Brief description of your team"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="themed-input"
                  />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    type="submit" 
                    className="flex-1 themed-btn"
                    disabled={createTeamMutation.isPending}
                  >
                    {createTeamMutation.isPending ? "Creating..." : "Create Team"}
                  </Button>
                  <Button 
                    type="button"
                    onClick={() => setSelectedOption(null)}
                    className="flex-1 border-2 border-gray-600 text-gray-300 bg-transparent hover:bg-gray-800"
                  >
                    Back
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Join Team Form */}
          {selectedOption === "join" && (
            <div className="content-card p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <h2 className="font-serif text-2xl font-bold gradient-text mb-2">Join Your Team</h2>
                <p className="text-gray-300">Enter the team code shared by your colleague</p>
              </div>
              
              <form onSubmit={handleJoinTeam} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Team Code *
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., TEAM-2024-ABC123"
                    value={teamCode}
                    onChange={(e) => setTeamCode(e.target.value)}
                    className="themed-input text-center font-mono text-lg"
                    required
                  />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    type="submit" 
                    className="flex-1 themed-btn"
                    disabled={joinTeamMutation.isPending}
                  >
                    {joinTeamMutation.isPending ? "Joining..." : "Join Team"}
                  </Button>
                  <Button 
                    type="button"
                    onClick={() => setSelectedOption(null)}
                    className="flex-1 border-2 border-gray-600 text-gray-300 bg-transparent hover:bg-gray-800"
                  >
                    Back
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Individual Confirmation */}
          {selectedOption === "individual" && (
            <div className="content-card p-8 max-w-md mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold gradient-text mb-4">Individual Learning</h2>
              <p className="text-gray-300 mb-6">
                You're choosing to start your leadership journey individually. You can always create or join a team later from your dashboard.
              </p>
              
              <div className="flex gap-3">
                <Button 
                  onClick={handleIndividualLearning}
                  className="flex-1 themed-btn"
                >
                  Continue Solo
                </Button>
                <Button 
                  onClick={() => setSelectedOption(null)}
                  className="flex-1 border-2 border-gray-600 text-gray-300 bg-transparent hover:bg-gray-800"
                >
                  Back
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}