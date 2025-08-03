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
      
      {/* Crop out unwanted UI elements */}
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Hide toast notifications */
          [data-radix-toast-viewport] {
            display: none !important;
          }
          
          /* Crop out blue banner from top */
          body {
            margin-top: -50px !important;
            padding-top: 50px !important;
            overflow-x: hidden !important;
          }
          
          /* Crop video to remove watermark and adjust positioning */
          .video-bg {
            object-fit: cover !important;
            object-position: 0% 0% !important;
            transform: scale(1.1) translateY(-25px) !important;
            clip-path: inset(25px 80px 0px 0px) !important;
          }
          
          /* Create overlay to mask Veo watermark area */
          .video-bg::after {
            content: '' !important;
            position: absolute !important;
            bottom: 10px !important;
            right: 10px !important;
            width: 100px !important;
            height: 40px !important;
            background: rgba(0, 0, 0, 0.8) !important;
            backdrop-filter: blur(10px) !important;
            display: block !important;
            z-index: 5 !important;
          }
          
          /* Force hide any remaining UI elements */
          div[style*="position: fixed"][style*="top: 0"],
          div[style*="background-color: rgb(0, 102, 204)"],
          .replit-ui-banner,
          [data-cy="deployment-banner"] {
            display: none !important;
            visibility: hidden !important;
          }
          
          /* Adjust main container to account for cropping */
          .relative.min-h-screen {
            margin-top: 0 !important;
            min-height: calc(100vh + 25px) !important;
          }
        `
      }} />
    </div>
  );
}
