import { useState } from "react";
import { useLocation } from "wouter";
import PasswordEntryModal from "@/components/password-entry-modal";
import VideoBackground from "@/components/video-background";
import { Pause, Play } from "lucide-react";
import inclusiveTitle from "@assets/image_1754386892618.png";
import leadersTitle from "@assets/image_1754386907341.png";
import projectTitle from "@assets/image_1754386946787.png";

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
      
      {/* Main Content - All the way to the right */}
      <main 
        id="main-content"
        className="fixed top-4 right-4 z-10"
        role="main"
      >
        <div className="text-right motion-safe:fade-in">
          {/* Hero Title with ornate Victorian-style images - Far Right Position */}
          <div className="mb-6 focus:outline-none" tabIndex={-1} role="img" aria-label="Inclusive Leaders Project">
            <h1 className="sr-only">Inclusive Leaders Project</h1>
            <div className="ornate-title-images flex flex-col items-end gap-2">
              <img 
                src={inclusiveTitle}
                alt="INCLUSIVE"
                className="h-[100px] w-auto object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] brightness-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(218,165,32,0.4)) brightness(1.1) contrast(1.05)'
                }}
              />
              <img 
                src={leadersTitle}
                alt="LEADERS"
                className="h-[100px] w-auto object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] brightness-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(218,165,32,0.4)) brightness(1.1) contrast(1.05)'
                }}
              />
              <img 
                src={projectTitle}
                alt="PROJECT"
                className="h-[100px] w-auto object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] brightness-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(218,165,32,0.4)) brightness(1.1) contrast(1.05)'
                }}
              />
            </div>
          </div>
          
          {/* Descriptive text for screen readers */}
          <p className="sr-only">
            Welcome to The Inclusive Leader's Project. A comprehensive platform for developing inclusive leadership skills through interactive modules and team collaboration.
          </p>
          
          {/* CTA Section with improved accessibility - Tight wrapped button */}
          <div className="flex justify-end" role="group" aria-label="Get started options">
            <button 
              onClick={handleEnter}
              className="font-display bg-blue-600 hover:bg-blue-700 text-white shadow-xl hover:shadow-2xl px-8 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all rounded-lg inline-block text-[18px] font-semibold"
              aria-describedby="enter-desc"
            >
              Enter with Invite Code
            </button>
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
          
          /* Responsive title image sizing */
          .ornate-title-images img {
            max-width: 100%;
            height: auto;
            transition: all 0.3s ease;
          }
          
          @media (max-width: 768px) {
            .ornate-title-images img {
              height: 80px !important;
            }
            
            .font-display.text-hero {
              font-size: 3rem !important;
              line-height: 1.1 !important;
            }
          }
          
          @media (max-width: 480px) {
            .ornate-title-images img {
              height: 60px !important;
            }
            
            .font-display.text-hero {
              font-size: 2.5rem !important;
            }
            
            .flex.flex-col.sm\\:flex-row {
              flex-direction: column !important;
              gap: 1rem !important;
            }
          }
          
          /* Enhanced Victorian ornate styling */
          .ornate-title-images {
            animation: gentle-glow 4s ease-in-out infinite alternate;
          }
          
          @keyframes gentle-glow {
            0% {
              filter: drop-shadow(0 4px 12px rgba(218,165,32,0.3)) brightness(1.05);
            }
            100% {
              filter: drop-shadow(0 6px 16px rgba(218,165,32,0.5)) brightness(1.15);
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
