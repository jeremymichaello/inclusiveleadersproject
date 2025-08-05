import { useState } from "react";
import { Link, useLocation } from "wouter";
import PasswordEntryModal from "@/components/password-entry-modal";
import VideoBackground from "@/components/video-background";
import { Pause, Play } from "lucide-react";

export default function Landing() {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [, setLocation] = useLocation();

  const handleEnter = () => {
    setShowPasswordModal(true);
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
      {/* Video Background */}
      <VideoBackground />
      {/* Video Controls for Accessibility */}
      <button
        onClick={() => {
          const video = document.querySelector('video');
          if (video) {
            if (isVideoPaused) {
              video.play();
              setIsVideoPaused(false);
            } else {
              video.pause();
              setIsVideoPaused(true);
            }
          }
        }}
        className="fixed bottom-4 left-4 z-20 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isVideoPaused ? "Play background video" : "Pause background video"}
      >
        {isVideoPaused ? <Play className="h-5 w-5 text-gray-700" /> : <Pause className="h-5 w-5 text-gray-700" />}
      </button>
      
      {/* Main Content - Centered and moved down */}
      <main 
        id="main-content"
        className="fixed top-[144px] left-1/2 transform -translate-x-1/2 z-10"
        role="main"
      >
        <div className="text-center motion-safe:fade-in">
          {/* Hero Title with proper heading hierarchy - Centered Position */}
          <h1 className="font-display gradient-text mb-6 tracking-tight focus:outline-none text-[90px] whitespace-pre-line" tabIndex={-1}>{`Inclusive Leaders
Project`}</h1>
          
          {/* Descriptive text for screen readers */}
          <p className="sr-only">
            Welcome to The Inclusive Leader's Project. A comprehensive platform for developing inclusive leadership skills through interactive modules and team collaboration.
          </p>
          
          {/* CTA Section with improved accessibility - Centered button */}
          <div className="flex justify-center gap-4" role="group" aria-label="Get started options">
            <Link href="/unit/north">
              <button 
                className="font-display bg-gray-600 hover:bg-gray-700 text-white shadow-xl hover:shadow-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all rounded-lg inline-block text-[18px] font-semibold"
                aria-describedby="explore-desc"
              >
                Explore Modules
              </button>
            </Link>
            <button 
              onClick={handleEnter}
              className="font-display bg-blue-600 hover:bg-blue-700 text-white shadow-xl hover:shadow-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all rounded-lg inline-block text-[18px] font-semibold"
              aria-describedby="enter-desc"
            >
              Enter with Invite Code
            </button>
            <span id="explore-desc" className="sr-only">
              Explore available modules without signing in
            </span>
            <span id="enter-desc" className="sr-only">
              Enter your invite code to start your leadership journey
            </span>
          </div>
        </div>
      </main>
      {/* Password Entry Modal */}
      <PasswordEntryModal 
        isOpen={showPasswordModal} 
        onClose={() => setShowPasswordModal(false)} 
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
          
          /* Ensure text contrast over light background */
          .gradient-text {
            filter: contrast(1.1) !important;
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
