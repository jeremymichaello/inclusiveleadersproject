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
    // Store the provider choice for branded messaging
    sessionStorage.setItem('authProvider', provider);
    sessionStorage.setItem('returnUrl', window.location.href);
    
    // Show branded loading overlay immediately
    setIsAuthenticating(true);
    setAuthStep('authenticating');
    
    // Create a full-screen branded overlay that will completely cover the Replit auth page
    const overlay = document.createElement('div');
    overlay.id = 'auth-overlay';
    overlay.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: linear-gradient(135deg, rgba(255, 248, 230, 0.99) 0%, rgba(255, 243, 210, 0.99) 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 999999;
        font-family: 'Playfair Display', serif;
        backdrop-filter: blur(10px);
      ">
        <div style="
          max-width: 600px;
          text-align: center;
          padding: 40px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 20px;
          border: 3px solid #8B4513;
          box-shadow: 0 30px 60px rgba(139, 69, 19, 0.4);
        ">
          <div style="
            width: 80px;
            height: 80px;
            border: 6px solid #8B4513;
            border-top: 6px solid transparent;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 30px auto;
          "></div>
          <h2 style="
            color: #5D2E0F;
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 20px;
          ">Almost There!</h2>
          <p style="
            color: #8B4513;
            font-size: 1.2rem;
            line-height: 1.6;
            margin-bottom: 25px;
          ">Connecting you with ${provider === 'google' ? 'Google' : 'Microsoft'} for secure authentication...</p>
          <div style="
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 20px;
          ">
            <div style="
              width: 12px;
              height: 12px;
              background: #8B4513;
              border-radius: 50%;
              animation: bounce 1.4s ease-in-out infinite both;
            "></div>
            <div style="
              width: 12px;
              height: 12px;
              background: #8B4513;
              border-radius: 50%;
              animation: bounce 1.4s ease-in-out 0.2s infinite both;
            "></div>
            <div style="
              width: 12px;
              height: 12px;
              background: #8B4513;
              border-radius: 50%;
              animation: bounce 1.4s ease-in-out 0.4s infinite both;
            "></div>
          </div>
        </div>
        <style>
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes bounce {
            0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
            40% { transform: scale(1.2); opacity: 1; }
          }
        </style>
      </div>
    `;
    document.body.appendChild(overlay);
    
    // Redirect to Google OAuth - the overlay will show loading state
    setTimeout(() => {
      window.location.href = `/api/custom-login/${provider}`;
    }, 300);
    
    // Keep the overlay visible longer to ensure complete coverage
    // It will be removed when the page reloads after successful auth
  };

  // Check if we're returning from authentication
  useEffect(() => {
    const authProvider = sessionStorage.getItem('authProvider');
    if (authProvider) {
      // We're returning from auth, remove any overlay and check success
      const overlay = document.getElementById('auth-overlay');
      if (overlay) {
        document.body.removeChild(overlay);
      }
      
      setAuthStep('success');
      sessionStorage.removeItem('authProvider');
      
      // Reload after showing success
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  }, []);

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