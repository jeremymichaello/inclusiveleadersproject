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
      
      {/* Hide toast notifications on landing page */}
      <style dangerouslySetInnerHTML={{
        __html: `
          [data-radix-toast-viewport] {
            display: none !important;
          }
        `
      }} />
    </div>
  );
}
