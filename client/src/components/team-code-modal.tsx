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
      return await apiRequest("POST", "/api/teams/join", { code });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've successfully joined the team.",
      });
      onClose();
      // Redirect to login to complete authentication
      window.location.href = "/api/login";
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join team. Please check the code and try again.",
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
    window.location.href = "/api/login";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="content-card max-w-md border-orange-400/20 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 ease-out hover:shadow-2xl">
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
            <button
              onClick={handleIndividualStart}
              className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
            >
              Don't have a team code? Start as individual
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
