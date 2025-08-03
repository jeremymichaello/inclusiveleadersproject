import { useState } from "react";
import VideoBackground from "@/components/video-background";
import Starfield from "@/components/starfield";
import AuthModal from "@/components/auth-modal";
import TeamCodeModal from "@/components/team-code-modal";

export default function Landing() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Starfield />
      <VideoBackground />
      
      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto fade-in">
          <h1 className="font-serif text-6xl md:text-7xl font-bold gradient-text mb-6">
            The Inclusive Leader's Project
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-12">
            A journey to lead with coherence through collaborative professional development.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => setShowAuthModal(true)}
              className="px-8 py-4 themed-btn rounded-lg text-lg shadow-lg"
            >
              Begin Your Journey
            </button>
            <button 
              onClick={() => setShowTeamModal(true)}
              className="px-8 py-4 border-2 border-orange-400 text-orange-400 font-semibold rounded-lg text-lg hover:bg-orange-400 hover:text-orange-900 transition-all"
            >
              Join Team with Code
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
    </div>
  );
}
