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
          {/* Apple Tree Leadership Metaphor */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 relative">
              {/* Apple Tree SVG */}
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
                {/* Tree Trunk */}
                <rect x="90" y="120" width="20" height="60" fill="#8B4513" rx="2" />
                
                {/* Tree Crown/Leaves */}
                <circle cx="100" cy="90" r="50" fill="#228B22" opacity="0.9" />
                <circle cx="85" cy="80" r="35" fill="#32CD32" opacity="0.8" />
                <circle cx="115" cy="85" r="40" fill="#228B22" opacity="0.8" />
                
                {/* Apples */}
                <circle cx="75" cy="75" r="4" fill="#DC143C" />
                <circle cx="125" cy="70" r="4" fill="#DC143C" />
                <circle cx="105" cy="95" r="4" fill="#DC143C" />
                <circle cx="95" cy="65" r="4" fill="#DC143C" />
                <circle cx="115" cy="105" r="4" fill="#DC143C" />
                
                {/* Apple Stems */}
                <line x1="75" y1="71" x2="75" y2="68" stroke="#8B4513" strokeWidth="1" />
                <line x1="125" y1="66" x2="125" y2="63" stroke="#8B4513" strokeWidth="1" />
                <line x1="105" y1="91" x2="105" y2="88" stroke="#8B4513" strokeWidth="1" />
                <line x1="95" y1="61" x2="95" y2="58" stroke="#8B4513" strokeWidth="1" />
                <line x1="115" y1="101" x2="115" y2="98" stroke="#8B4513" strokeWidth="1" />
                
                {/* Roots (subtle) */}
                <path d="M 85 180 Q 70 185 60 190" stroke="#654321" strokeWidth="2" fill="none" opacity="0.6" />
                <path d="M 100 180 Q 100 190 100 195" stroke="#654321" strokeWidth="3" fill="none" opacity="0.6" />
                <path d="M 115 180 Q 130 185 140 190" stroke="#654321" strokeWidth="2" fill="none" opacity="0.6" />
              </svg>
            </div>
            
            {/* Brand Mark */}
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-2xl flex items-center justify-center mb-4 shadow-xl">
              <span className="text-xl font-bold text-brand-navy">ILP</span>
            </div>
          </div>
          
          {/* Hero Title */}
          <h1 className="font-display text-hero gradient-text mb-8 tracking-tight">
            The Inclusive Leader's Project
          </h1>
          
          {/* Leadership Tree Metaphor Description */}
          <p className="text-body-large text-text-secondary mb-4 max-w-3xl mx-auto leading-relaxed font-medium">
            Like a tree that grows strong roots, solid foundations, and bears fruit, your leadership journey begins here.
          </p>
          
          {/* Value Proposition */}
          <p className="text-body text-text-tertiary mb-8 max-w-2xl mx-auto">
            Develop deep roots of knowledge, grow branches of influence, and cultivate the fruits of inclusive leadership.
          </p>
          
          {/* Tree Metaphor Elements */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-body-small">
            <div className="flex items-center gap-2 text-text-tertiary">
              <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
              <span>Strong Roots = Core Values</span>
            </div>
            <div className="flex items-center gap-2 text-text-tertiary">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span>Growing Branches = Expanding Influence</span>
            </div>
            <div className="flex items-center gap-2 text-text-tertiary">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span>Rich Fruit = Leadership Impact</span>
            </div>
          </div>
          
          {/* Enhanced CTA Section */}
          <div className="space-y-6">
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
            
            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-text-tertiary text-body-small mt-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                <span>Evidence-Based Methods</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                <span>Expert-Designed Content</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                <span>Team Collaboration</span>
              </div>
            </div>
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
    </div>
  );
}
