import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import VideoBackground from "@/components/video-background";
import AuthModal from "@/components/auth-modal";
import TeamCodeModal from "@/components/team-code-modal";

export default function Landing() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleBeginJourney = () => {
    if (isAuthenticated) {
      // If already authenticated, go directly to team setup or dashboard
      setLocation('/team-setup');
    } else {
      // If not authenticated, show auth modal
      setShowAuthModal(true);
    }
  };

  const handleJoinTeam = () => {
    if (isAuthenticated) {
      // If already authenticated, go directly to team setup
      setLocation('/team-setup');
    } else {
      // If not authenticated, show team code modal
      setShowTeamModal(true);
    }
  };

  return (
    <div className="relative min-h-screen">
      <VideoBackground />
      
      {/* Hero Section - Enhanced Professional Layout */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-5xl mx-auto fade-in">
          {/* Hero Title */}
          <h1 className="font-display text-hero gradient-text mb-12 tracking-tight">
            The Inclusive Leader's Project
          </h1>
          
          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleBeginJourney}
              className="themed-btn text-body font-ui shadow-xl hover:shadow-2xl px-8 py-4 text-lg"
            >
              {isAuthenticated ? 'Continue to Dashboard' : 'Begin Your Journey'}
            </button>
            <button 
              onClick={handleJoinTeam}
              className="themed-btn text-body font-ui shadow-xl hover:shadow-2xl px-8 py-4 text-lg"
            >
              {isAuthenticated ? 'Manage Teams' : 'Join Team with Code'}
            </button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
      <TeamCodeModal 
        isOpen={showTeamModal} 
        onClose={() => setShowTeamModal(false)} 
      />
      
      {/* Deployment-ready styling */}
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Hide toast notifications */
          [data-radix-toast-viewport] {
            display: none !important;
          }
          
          /* Ensure clean full-screen layout for deployment */
          body {
            overflow-x: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Video positioning optimized for deployment */
          .video-bg {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            object-fit: cover !important;
            object-position: center center !important;
            z-index: -1 !important;
          }
          
          /* Mask video watermark area (bottom-right) */
          .video-bg::after {
            content: '' !important;
            position: absolute !important;
            bottom: 15px !important;
            right: 15px !important;
            width: 80px !important;
            height: 30px !important;
            background: linear-gradient(135deg, transparent 30%, rgba(0, 0, 0, 0.6) 100%) !important;
            backdrop-filter: blur(8px) !important;
            border-radius: 4px !important;
            z-index: 1 !important;
          }
          
          /* Hide development-only UI elements (safe for deployment) */
          .replit-ui-banner,
          [data-cy="deployment-banner"],
          div[data-testid*="banner"] {
            display: none !important;
            visibility: hidden !important;
          }
          
          /* Ensure proper container sizing */
          .relative.min-h-screen {
            position: relative !important;
            min-height: 100vh !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Responsive text sizing for deployment */
          @media (max-width: 768px) {
            .font-display.text-hero {
              font-size: 3rem !important;
              line-height: 1.1 !important;
            }
          }
          
          @media (max-width: 480px) {
            .font-display.text-hero {
              font-size: 2.5rem !important;
            }
            
            .flex.flex-col.sm\\:flex-row {
              flex-direction: column !important;
              gap: 1rem !important;
            }
          }
        `
      }} />
    </div>
  );
}
