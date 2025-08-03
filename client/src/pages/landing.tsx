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
              className="themed-btn-secondary text-body font-ui px-8 py-4 text-lg"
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
      
      {/* Hide unwanted UI elements on landing page */}
      <style dangerouslySetInnerHTML={{
        __html: `
          [data-radix-toast-viewport] {
            display: none !important;
          }
          /* Hide Replit deployment banner */
          div[style*="background-color: rgb(0, 102, 204)"],
          div[style*="background: rgb(0, 102, 204)"],
          .replit-ui-banner,
          [data-cy="deployment-banner"],
          .banner,
          .deployment-prompt,
          div:contains("Ready to share with the world"),
          div:contains("Deploy") {
            display: none !important;
          }
          /* Hide video watermarks and overlays */
          video::after,
          video::before,
          .video-watermark,
          .veo-logo,
          div:contains("Veo"),
          span:contains("Veo") {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
          }
          /* Hide any overlay text on video */
          .video-bg::after,
          .video-bg::before {
            display: none !important;
          }
          /* Force hide blue overlays */
          div[style*="position: fixed"][style*="top: 0"],
          div[style*="position: absolute"][style*="top: 0"] {
            background: transparent !important;
          }
        `
      }} />
    </div>
  );
}
