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

  const handleLogin = () => {
    if (isAuthenticated) {
      // If already authenticated, go directly to dashboard
      setLocation('/dashboard');
    } else {
      // Redirect to login endpoint for authentication
      window.location.href = '/api/login';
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
      {/* Skip Navigation Links for Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded focus:shadow-lg"
      >
        Skip to main content
      </a>
      
      {/* Video Background with Accessibility */}
      <div 
        role="img" 
        aria-label="Professional leadership development background video showing modern office environments and collaborative workspaces"
      >
        <VideoBackground />
      </div>
      
      {/* Pause Video Button for Accessibility */}
      <button
        onClick={() => {
          const video = document.querySelector('video');
          if (video) {
            if (video.paused) {
              video.play();
            } else {
              video.pause();
            }
          }
        }}
        className="fixed top-4 right-4 z-20 p-2 bg-black bg-opacity-75 text-white rounded-full hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-white transition-all"
        aria-label="Pause or play background video"
        title="Pause/Play Video"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
        </svg>
      </button>
      
      {/* Main Content - All the way to the right */}
      <main 
        id="main-content"
        className="fixed top-4 right-4 z-10"
        role="main"
      >
        <div className="text-right motion-safe:fade-in">
          {/* Hero Title with proper heading hierarchy - Far Right Position */}
          <h1 className="font-display text-4xl gradient-text mb-6 tracking-tight focus:outline-none" tabIndex={-1}>
            The Inclusive Leader's Project
          </h1>
          
          {/* Descriptive text for screen readers */}
          <p className="sr-only">
            Welcome to The Inclusive Leader's Project. A comprehensive platform for developing inclusive leadership skills through interactive modules and team collaboration.
          </p>
          
          {/* CTA Section with improved accessibility - Tight wrapped button */}
          <div className="flex justify-end" role="group" aria-label="Get started options">
            <button 
              onClick={handleLogin}
              className="font-display text-2xl gradient-text shadow-xl hover:shadow-2xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all bg-transparent border-2 border-white/30 hover:border-white/50 rounded-lg inline-block"
              aria-describedby="login-desc"
            >
              {isAuthenticated ? 'Continue to Dashboard' : 'Log In / Create Account'}
            </button>
            <span id="login-desc" className="sr-only">
              {isAuthenticated 
                ? 'Navigate to your personal dashboard to access leadership training'
                : 'Sign in with your account or create a new one to start your leadership journey'
              }
            </span>
          </div>
        </div>
      </main>

      {/* Modals */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
      <TeamCodeModal 
        isOpen={showTeamModal} 
        onClose={() => setShowTeamModal(false)} 
      />
      
      {/* WCAG Compliant Styling */}
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Hide toast notifications */
          [data-radix-toast-viewport] {
            display: none !important;
          }
          
          /* Respect reduced motion preferences */
          @media (prefers-reduced-motion: reduce) {
            .motion-safe\\:fade-in {
              animation: none !important;
              transition: none !important;
            }
            
            .video-bg {
              animation-play-state: paused !important;
            }
            
            * {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
          
          /* Enhanced focus indicators for accessibility */
          button:focus-visible,
          a:focus-visible {
            outline: 3px solid #ffffff !important;
            outline-offset: 2px !important;
            box-shadow: 0 0 0 5px rgba(59, 130, 246, 0.5) !important;
          }
          
          /* Ensure text contrast over video */
          .gradient-text {
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8), 
                         0 0 8px rgba(0, 0, 0, 0.6) !important;
            filter: contrast(1.2) !important;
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
          
          /* Ensure minimum contrast ratios */
          .themed-btn {
            min-height: 44px !important;
            border: 2px solid rgba(255, 255, 255, 0.3) !important;
          }
          
          /* Skip link styling */
          .sr-only {
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            padding: 0 !important;
            margin: -1px !important;
            overflow: hidden !important;
            clip: rect(0, 0, 0, 0) !important;
            white-space: nowrap !important;
            border: 0 !important;
          }
          
          .focus\\:not-sr-only:focus {
            position: static !important;
            width: auto !important;
            height: auto !important;
            padding: 0.5rem 1rem !important;
            margin: 0 !important;
            overflow: visible !important;
            clip: auto !important;
            white-space: normal !important;
          }
          
          /* Responsive text sizing */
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
          
          /* Text spacing support for WCAG 1.4.12 */
          * {
            line-height: 1.5 !important;
          }
          
          h1 {
            line-height: 1.2 !important;
          }
        `
      }} />
    </div>
  );
}
