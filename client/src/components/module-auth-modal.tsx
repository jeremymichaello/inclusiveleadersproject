import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AlertCircle, Lock, LogIn } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiRequest } from "@/lib/queryClient";

interface ModuleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleName?: string;
}

export default function ModuleAuthModal({ isOpen, onClose, moduleName }: ModuleAuthModalProps) {
  const [inviteCode, setInviteCode] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const loginMutation = useMutation({
    mutationFn: async (data: { inviteCode: string; email: string; firstName: string; lastName: string }) => {
      return apiRequest("/api/login", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      // Reload the page to update authentication state
      window.location.reload();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({
      inviteCode: inviteCode.toUpperCase(),
      email,
      firstName,
      lastName,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <LogIn className="h-6 w-6 text-blue-600" />
            Sign In to Continue
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            {moduleName 
              ? `Please sign in to access "${moduleName}" and start your learning journey`
              : "Please sign in to access this module and start your learning journey"
            }
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="invite-code" className="text-gray-700">Invite Code</Label>
            <Input
              id="invite-code"
              type="text"
              placeholder="Enter your invite code"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              className="uppercase"
              required
            />
            <p className="text-xs text-gray-500">Contact your administrator if you don't have an invite code</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first-name" className="text-gray-700">First Name</Label>
              <Input
                id="first-name"
                type="text"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="last-name" className="text-gray-700">Last Name</Label>
              <Input
                id="last-name"
                type="text"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          {loginMutation.isError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Invalid invite code. Please check your code and try again.
              </AlertDescription>
            </Alert>
          )}

          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-4">
              By signing in, you'll gain access to:
            </p>
            <ul className="space-y-1 text-sm text-gray-500">
              <li>• All learning modules and interactive content</li>
              <li>• Progress tracking and personal notes</li>
              <li>• Team collaboration features</li>
              <li>• Certificates of completion</li>
            </ul>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign In"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}