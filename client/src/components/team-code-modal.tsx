import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TeamCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TeamCodeModal({ isOpen, onClose }: TeamCodeModalProps) {
  const [teamCode, setTeamCode] = useState("");
  const { toast } = useToast();

  const joinTeamMutation = useMutation({
    mutationFn: async (code: string) => {
      return await apiRequest("/api/teams/join", {
        method: "POST",
        body: JSON.stringify({ code }),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've successfully joined the team.",
      });
      onClose();
      // Redirect to login to complete authentication
      window.location.reload();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join team. Please check the code and try again.",
        variant: "destructive",
      });
    },
  });

  const createTeamMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/teams/create", {
        method: "POST",
        body: JSON.stringify({}),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've successfully created a new team.",
      });
      onClose();
      // Redirect to login to complete authentication
      window.location.reload();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create team. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamCode.trim()) {
      joinTeamMutation.mutate(teamCode.trim().toUpperCase());
    }
  };

  const handleIndividualStart = () => {
    onClose();
    // Redirect to login for individual access
    window.location.reload();
  };

  const handleCreateTeam = () => {
    createTeamMutation.mutate();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900/95 backdrop-blur-lg border border-orange-400/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-bold gradient-text text-center">
            Join Your Team
          </DialogTitle>
          <DialogDescription className="text-center text-gray-300">
            Enter your team code to collaborate with your colleagues.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              placeholder="Enter Team Code (e.g., TEAM-2024-ALPHA)"
              value={teamCode}
              onChange={(e) => setTeamCode(e.target.value)}
              className="themed-input text-center font-mono text-lg"
              required
            />
            <Button 
              type="submit" 
              className="w-full themed-btn"
              disabled={joinTeamMutation.isPending}
            >
              {joinTeamMutation.isPending ? "Joining..." : "Join Team"}
            </Button>
          </form>

          <div className="text-center">
            <Button
              onClick={handleCreateTeam}
              className="w-full themed-btn"
              disabled={createTeamMutation.isPending}
            >
              {createTeamMutation.isPending ? "Creating..." : "Create New Team"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
