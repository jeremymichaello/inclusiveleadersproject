import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SiGoogle } from "react-icons/si";
import { Square, User, Shield, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
}

export function AuthModal({ 
  open, 
  onOpenChange,
  title = "Welcome to Your Learning Journey",
  description = "Sign in to unlock your personalized learning experience and track your progress across all modules."
}: AuthModalProps) {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authStep, setAuthStep] = useState<'choose' | 'authenticating' | 'success'>('choose');

  const handleLogin = (provider: 'google' | 'microsoft') => {
    setIsAuthenticating(true);
    setAuthStep('authenticating');
    
    // Store return URL
    sessionStorage.setItem('returnUrl', window.location.href);
    
    // Create popup window with better sizing and positioning
    const width = 500;
    const height = 650;
    const left = (screen.width - width) / 2;
    const top = (screen.height - height) / 2;
    
    const popup = window.open(
      '/api/login', 
      'auth-popup', 
      `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes,status=no,menubar=no,toolbar=no`
    );
    
    // Focus the popup
    if (popup) {
      popup.focus();
    }
    
    // Listen for popup close and check authentication
    const checkClosed = setInterval(() => {
      if (popup?.closed) {
        clearInterval(checkClosed);
        setAuthStep('success');
        // Small delay before reloading to show success state
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    }, 500);
    
    // Fallback timeout
    setTimeout(() => {
      if (!popup?.closed) {
        clearInterval(checkClosed);
        setIsAuthenticating(false);
        setAuthStep('choose');
      }
    }, 30000); // 30 second timeout
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg border-none shadow-2xl">
        {/* Elegant background with parchment styling */}
        <div 
          className="absolute inset-0 rounded-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 248, 230, 0.98) 0%, rgba(255, 243, 210, 0.95) 100%)',
            border: '3px solid #8B4513',
            boxShadow: '0 20px 40px rgba(139, 69, 19, 0.6)'
          }}
        />
        
        <div className="relative z-10 p-6">
          <DialogHeader className="text-center mb-8">
            {/* Compass Icon */}
            <div className="flex justify-center mb-4">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #8B4513 0%, #5D2E0F 100%)',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.4)'
                }}
              >
                <User className="h-8 w-8" style={{ color: '#FFF8E6' }} />
              </div>
            </div>
            
            <DialogTitle 
              className="text-2xl font-bold mb-3"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                color: '#5D2E0F'
              }}
            >
              {authStep === 'authenticating' ? 'Connecting Your Account...' :
               authStep === 'success' ? 'Welcome Aboard!' : title}
            </DialogTitle>
            
            <DialogDescription 
              className="text-center leading-relaxed"
              style={{ 
                fontFamily: 'serif',
                color: '#8B4513',
                fontSize: '1rem'
              }}
            >
              {authStep === 'authenticating' ? 'Please complete sign-in in the popup window.' :
               authStep === 'success' ? 'Your account is connected! Refreshing your experience...' : description}
            </DialogDescription>
          </DialogHeader>

          {authStep === 'choose' && (
            <div className="space-y-4">
              {/* Benefits */}
              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div className="flex flex-col items-center gap-2">
                  <BookOpen className="h-6 w-6" style={{ color: '#8B4513' }} />
                  <span style={{ fontFamily: 'serif', fontSize: '0.875rem', color: '#8B4513' }}>
                    Track Progress
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Shield className="h-6 w-6" style={{ color: '#8B4513' }} />
                  <span style={{ fontFamily: 'serif', fontSize: '0.875rem', color: '#8B4513' }}>
                    Secure Sync
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <User className="h-6 w-6" style={{ color: '#8B4513' }} />
                  <span style={{ fontFamily: 'serif', fontSize: '0.875rem', color: '#8B4513' }}>
                    Personal Profile
                  </span>
                </div>
              </div>

              {/* Login Buttons */}
              <Button
                onClick={() => handleLogin('google')}
                disabled={isAuthenticating}
                className="w-full flex items-center justify-center gap-3 h-14 text-lg font-medium transition-all hover:scale-105"
                style={{
                  backgroundColor: '#4285f4',
                  color: 'white',
                  border: '2px solid #357ae8',
                  fontFamily: 'Playfair Display, serif',
                  boxShadow: '0 4px 12px rgba(66, 133, 244, 0.3)'
                }}
              >
                <SiGoogle className="w-6 h-6" />
                Continue with Google
              </Button>
              
              <Button
                onClick={() => handleLogin('microsoft')}
                disabled={isAuthenticating}
                className="w-full flex items-center justify-center gap-3 h-14 text-lg font-medium transition-all hover:scale-105"
                style={{
                  backgroundColor: '#0078d4',
                  color: 'white',
                  border: '2px solid #106ebe',
                  fontFamily: 'Playfair Display, serif',
                  boxShadow: '0 4px 12px rgba(0, 120, 212, 0.3)'
                }}
              >
                <Square className="w-6 h-6" />
                Continue with Microsoft
              </Button>
            </div>
          )}

          {authStep === 'authenticating' && (
            <div className="text-center py-8">
              <div className="animate-spin w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full mx-auto mb-4"></div>
              <p style={{ fontFamily: 'serif', color: '#8B4513' }}>
                Authenticating with your chosen provider...
              </p>
            </div>
          )}

          {authStep === 'success' && (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <p style={{ fontFamily: 'serif', color: '#8B4513' }}>
                Successfully authenticated! Loading your personalized experience...
              </p>
            </div>
          )}

          {authStep === 'choose' && (
            <div className="text-center mt-6">
              <p style={{ fontFamily: 'serif', fontSize: '0.875rem', color: '#8B4513', opacity: 0.8 }}>
                Your learning progress will be securely saved and synchronized across all devices.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}