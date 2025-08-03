import { useState } from "react";
import VideoBackground from "@/components/video-background";
import AuthModal from "@/components/auth-modal";
import TeamCodeModal from "@/components/team-code-modal";

export default function Landing() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  return (
    <div className="relative min-h-screen">
      <VideoBackground />
      
      {/* Hero Section - Enhanced Professional Layout */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-5xl mx-auto fade-in">
          {/* Brand Mark */}
          <div className="mb-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand-gold to-brand-gold-dark rounded-2xl flex items-center justify-center mb-4 shadow-2xl">
              <span className="text-2xl font-bold text-brand-navy">ILP</span>
            </div>
          </div>
          
          {/* Hero Title */}
          <h1 className="font-display text-hero gradient-text mb-8 tracking-tight">
            The Inclusive Leader's Project
          </h1>
          
          {/* Subtitle */}
          <p className="text-body-large text-text-secondary mb-4 max-w-3xl mx-auto leading-relaxed font-medium">
            A transformative journey to lead with coherence through collaborative professional development.
          </p>
          
          {/* Value Proposition */}
          <p className="text-body text-text-tertiary mb-12 max-w-2xl mx-auto">
            Join thousands of leaders building inclusive, adaptive organizations through evidence-based learning experiences.
          </p>
          
          {/* Enhanced CTA Section */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => setShowAuthModal(true)}
                className="themed-btn text-body font-ui shadow-xl hover:shadow-2xl px-8 py-4 text-lg"
              >
                Begin Your Journey
              </button>
              <button 
                onClick={() => setShowTeamModal(true)}
                className="themed-btn-secondary text-body font-ui px-8 py-4 text-lg"
              >
                Join Team with Code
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
