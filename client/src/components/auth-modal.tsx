import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SiGoogle } from "react-icons/si";
import { Square } from "lucide-react";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
}

export function AuthModal({ 
  open, 
  onOpenChange,
  title = "Sign in to Continue",
  description = "Please sign in with your Google or Microsoft account to save your progress and continue with the modules."
}: AuthModalProps) {
  const handleGoogleLogin = () => {
    window.location.href = '/api/login';
  };

  const handleMicrosoftLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-center pt-2">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-6">
          <Button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 h-12"
            variant="outline"
          >
            <SiGoogle className="w-5 h-5" />
            Continue with Google
          </Button>
          <Button
            onClick={handleMicrosoftLogin}
            className="w-full flex items-center justify-center gap-3 h-12"
            variant="outline"
          >
            <Square className="w-5 h-5" />
            Continue with Microsoft
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-4">
          Your progress will be saved automatically once you sign in.
        </p>
      </DialogContent>
    </Dialog>
  );
}